import { Form, useLoaderData, useActionData } from "react-router";

export async function loader() {
  return { email: "support@example.com", phone: "+1-800-555-1234" };
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  return { message: `Thank you for reaching out! We received your message: ${formData.get("msg")}` };
}

export default function Contact() {
  const { email, phone } = useLoaderData() as { email: string; phone: string };
  const actionData = useActionData() as { message?: string };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p>
        We'd love to hear from you! Reach us at <b>{email}</b> or call <b>{phone}</b>.
      </p>
      <Form method="post">
        <input type="text" name="msg" placeholder="Enter your message" />
        <button type="submit">Send</button>
      </Form>
      {actionData?.message && <p className="success-msg">{actionData.message}</p>}
    </div>
  );
}
