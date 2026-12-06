


// import { Injectable } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import * as nodemailer from 'nodemailer';

// @Injectable()
// export class MailService {
//   private transporter: nodemailer.Transporter;

//   constructor(private configService: ConfigService) {
//     this.transporter = nodemailer.createTransport({
//       host: this.configService.getOrThrow<string>('SMTP_HOST'),

//       port: this.configService.getOrThrow<number>('SMTP_PORT'),

//       secure: false,
//       requireTLS: true,

//       auth: {
//         user: this.configService.getOrThrow<string>('SMTP_USER'),
//         pass: this.configService.getOrThrow<string>('SMTP_PASS'),
//       },
//     });
//   }

//   async sendEmail(to: string, subject: string, message: string) {
//     return this.transporter.sendMail({
//       from: this.configService.getOrThrow<string>('SMTP_USER'),
//       to,
//       subject,
//       text: message,
//     });
//   }
// }


import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const port = this.configService.getOrThrow<number>('SMTP_PORT');

    this.transporter = nodemailer.createTransport({
      host: this.configService.getOrThrow<string>('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: {
        user: this.configService.getOrThrow<string>('SMTP_USER'),
        pass: this.configService.getOrThrow<string>('SMTP_PASS'),
      },
    });
  }

  // Escape special HTML characters
  private escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };

      return entities[character];
    });
  }




// async sendEventUpdated(
//   organizerEmail: string,
//   eventTitle: string,
// ): Promise<void> {

//   // Escape event title before inserting into HTML
//   const safeTitle = eventTitle.replace(/[&<>"']/g, (char) => {
//     const entities: Record<string, string> = {
//       '&': '&amp;',
//       '<': '&lt;',
//       '>': '&gt;',
//       '"': '&quot;',
//       "'": '&#39;',
//     };

//     return entities[char];
//   });

//   await this.transporter.sendMail({
//     from: this.configService.get<string>('SMTP_USER'),
//     to: organizerEmail,
//     subject: 'Your event has been updated',

//     text: `Your event "${eventTitle}" has been updated by an administrator.`,

//     html: `
//       <h2>Event Update Notification</h2>

//       <p>
//         Your event <strong>${safeTitle}</strong>
//         has been updated by an administrator.
//       </p>
//     `,
//   });

//   // console.log('Sending event update email to:', email);
// }


async sendEventUpdated(
  organizerEmail: string,
  eventTitle: string,
): Promise<void> {
  console.log(' sendEventUpdated() was called');
  console.log('Recipient:', organizerEmail);
  console.log('Event:', eventTitle);

  const safeTitle = eventTitle.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });

  await this.transporter.sendMail({
    from: this.configService.get<string>('SMTP_USER'),
    to: organizerEmail,
    subject: 'Your event has been updated',
    text: `Your event "${eventTitle}" has been updated by an administrator.`,
    html: `
      <h2>Event Update Notification</h2>
      <p>Your event <strong>${safeTitle}</strong>
      has been updated by an administrator.</p>
    `,
  });

  console.log(' Email accepted by SMTP transport');
}


  // Public method
  async sendWelcomeEmail(to: string, name: string) {
    const safeName = this.escapeHtml(name);

    const subject = 'Welcome to Campus Event!';

    const text = `
Hello ${name},
Welcome to Campus Event!
We are happy to have you with us.
`;

    const html = `
      <h2>Hello ${safeName},</h2>
      <p>Welcome to Campus Event!</p>
      <p>We are happy to have you with us.</p>
    `;

    try {
      await this.transporter.sendMail({
        from: this.configService.getOrThrow<string>('SMTP_FROM'),
        to,
        subject,
        text,
        html,
      });

      return {
        success: true,
        message: 'Welcome email sent successfully',
      };
    } catch (error) {
      this.logger.error(
        'Failed to send welcome email',
        error instanceof Error ? error.stack : String(error),
      );

      return {
        success: false,
        message: 'Unable to send welcome email',
      };
    }
  }
}
