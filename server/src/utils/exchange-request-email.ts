interface EmailBook {
  name: string;
  url: string;
}

interface ExchangeRequestEmailProps {
  senderName: string;
  senderEmail: string;
  requestedBook: EmailBook;
  offeredBooks: EmailBook[];
}

const colors = {
  background: "#fafafa",
  card: "#ffffff",
  border: "#e4e4e7",
  foreground: "#09090b",
  text: "#3f3f46",
  muted: "#71717a",
  primary: "#18181b",
  primaryForeground: "#fafafa",
};

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => htmlEntities[char] ?? char);

const font =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function exchangeRequestEmail({
  senderName,
  senderEmail,
  requestedBook,
  offeredBooks,
}: ExchangeRequestEmailProps) {
  const subject = `Exchange request for "${requestedBook.name}"`;

  const offeredBooksText = offeredBooks.length
    ? offeredBooks.map((book) => `- ${book.name}: ${book.url}`).join("\n")
    : "No books available.";

  const text = `Hello!

${senderName} wants to exchange your book "${requestedBook.name}".
${requestedBook.url}

Books offered for exchange:

${offeredBooksText}

Sender's email: ${senderEmail}
`;

  const safeSenderName = escapeHtml(senderName);
  const safeSenderEmail = escapeHtml(senderEmail);
  const safeRequestedBookName = escapeHtml(requestedBook.name);

  const offeredBooksHtml = offeredBooks.length
    ? offeredBooks
        .map(
          (book) => `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid ${colors.border}; font-size: 14px;">
                <a href="${book.url}" style="color: ${colors.foreground}; text-decoration: underline; text-underline-offset: 3px;">${escapeHtml(book.name)}</a>
              </td>
            </tr>`,
        )
        .join("")
    : `
            <tr>
              <td style="padding: 10px 0; font-size: 14px; color: ${colors.muted};">No books available.</td>
            </tr>`;

  const html = `
<div style="margin: 0; padding: 32px 16px; background: ${colors.background}; font-family: ${font};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px; margin: 0 auto; background: ${colors.card}; border: 1px solid ${colors.border}; border-radius: 12px;">
    <tr>
      <td style="padding: 32px;">
        <p style="margin: 0 0 24px; font-size: 13px; font-weight: 600; color: ${colors.foreground};">Book Exchange</p>

        <h1 style="margin: 0 0 8px; font-size: 20px; font-weight: 600; color: ${colors.foreground};">New exchange request</h1>
        <p style="margin: 0 0 24px; font-size: 14px; line-height: 1.6; color: ${colors.text};">
          <strong style="color: ${colors.foreground};">${safeSenderName}</strong> wants to exchange your book:
        </p>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid ${colors.border}; border-radius: 8px;">
          <tr>
            <td style="padding: 14px 16px; font-size: 15px; font-weight: 600; color: ${colors.foreground};">${safeRequestedBookName}</td>
            <td align="right" style="padding: 14px 16px;">
              <a href="${requestedBook.url}" style="font-size: 13px; color: ${colors.muted}; text-decoration: none;">View book &rarr;</a>
            </td>
          </tr>
        </table>

        <h2 style="margin: 32px 0 4px; font-size: 14px; font-weight: 600; color: ${colors.foreground};">Books offered for exchange</h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${offeredBooksHtml}
        </table>

        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top: 32px;">
          <tr>
            <td style="background: ${colors.primary}; border-radius: 8px;">
              <a href="mailto:${safeSenderEmail}" style="display: inline-block; padding: 10px 18px; font-size: 14px; font-weight: 500; color: ${colors.primaryForeground}; text-decoration: none;">Reply to ${safeSenderName}</a>
            </td>
          </tr>
        </table>

        <p style="margin: 24px 0 0; padding-top: 24px; border-top: 1px solid ${colors.border}; font-size: 13px; line-height: 1.6; color: ${colors.muted};">
          Sender's email: <a href="mailto:${safeSenderEmail}" style="color: ${colors.muted};">${safeSenderEmail}</a>
        </p>
      </td>
    </tr>
  </table>
</div>`;

  return { subject, text, html };
}
