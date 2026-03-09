import { fetchAllNews, formatNewsSummary } from "@/lib/rss-utils";
import { inngest } from "./client";
import { Resend } from "resend";

export const helloWorld = inngest.createFunction(
    { id: "hello-world" },
    { event: "test/hello.world" },
    async ({ event, step }) => {
        await step.sleep("wait-a-moment", "1s");
        return { message: `Hello ${event.data.email}!` };
    },
);
export const sendDailyNews = inngest.createFunction(
    { id: "send-daily-news" },
    // { event: "test/send.daily.news" },
    { cron: "58 6 * * *" },
    async ({ event, step }) => {
        const newsItems = await step.run("fetch-news", async () => {
            const news = await fetchAllNews();
            console.log('newsItems', news);

            return news
        });
        const newsSummary = await step.run("format-news", async () => {
            const summary = formatNewsSummary(newsItems)
            console.log('newsSummary', summary);

            return summary
        })
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { data, error } = await step.run("create-email", async () => {
            const result = await resend.broadcasts.create({
                from: 'Acme <apex@louxiaxiaohei.com>',
                segmentId: 'e9f060a6-742c-414c-9ff0-5814ff264464',
                subject: `Daily Briefs - ${new Date().toLocaleDateString('zh-CN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}`,
                html: newsSummary.html
            })
            return result
        })
        const { error: sendError } = await step.run("send-email", async () => {
            const result = await resend.broadcasts.send(data?.id!)
            return result
        })
        if (sendError) {
            return { message: sendError.message }
        }
        return { message: 'Email sent successfully' }
    },
);