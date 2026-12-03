import PostalMime from "postal-mime";

interface Env {
  TOKEN: string;
}

export default {
  async email(message: ForwardableEmailMessage, env: Env) {
    const message_from = message.from;
    const message_to = message.to;
    const infoHTML = `<div style="background-color: white; color: black;"><ul><li>From: ${message_from}</li><li>To: ${message_to}</li></ul>`;

    const email = await PostalMime.parse(message.raw);
    const email_subject = email.subject;
    const email_content = email.html ?? email.text;
    const contentHTML = `<details><summary><strong style="font-size: 20px;">${email_subject}</strong></summary>${email_content}</details></div>`;

    await fetch(
      `https://chat-go.jwzhd.com/open-apis/v1/bot/send?token=${env.TOKEN}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          recvId: message_to.split("@")[0],
          recvType: "user",
          contentType: "html",
          content: { text: infoHTML + `<hr>` + contentHTML },
        }),
      },
    );
  },
} satisfies ExportedHandler<Env>;
