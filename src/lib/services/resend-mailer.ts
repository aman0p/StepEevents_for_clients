import { Resend } from 'resend';
import { ContactFormEmail, ContactFormConfirmationEmail } from '@/lib/email-templates/contact-form';
import type { ContactFormData } from '@/lib/schemas/contact';

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailResponse {
  success: boolean;
  message: string;
  data?: any;
}

export class ResendMailerService {
  /**
   * Send contact form notification to admin
   */
  static async sendContactFormNotification(formData: ContactFormData): Promise<EmailResponse> {
    try {
      const { data, error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || 'noreply@yourdomain.com',
        to: process.env.ADMIN_EMAIL || 'admin@yourdomain.com',
        subject: `New Contact Form Submission from ${formData.name}`,
        react: ContactFormEmail({
          name: formData.name,
          email: formData.email,
          number: formData.number,
          cities: formData.cities,
          interest: formData.interest,
          message: formData.message,
        }),
      });

      if (error) {
        console.error('Resend error:', error);
        return {
          success: false,
          message: 'Failed to send notification email',
          data: {
            error,
          },
        };
      }

      return {
        success: true,
        message: 'Notification email sent successfully',
        data,
      };
    } catch (error: any) {
      console.error('Email sending error:', error, error?.stack);
      return {
        success: false,
        message: 'Failed to send notification email',
        data: {
          error: error?.message || error,
          stack: error?.stack || null,
        },
      };
    }
  }

  /**
   * Send confirmation email to user
   */
  static async sendContactFormConfirmation(formData: ContactFormData): Promise<EmailResponse> {
    try {
      const { data, error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || 'noreply@yourdomain.com',
        to: formData.email,
        subject: 'Thank you for contacting us!',
        react: ContactFormConfirmationEmail({
          name: formData.name,
        }),
      });

      if (error) {
        console.error('Resend error:', error);
        return {
          success: false,
          message: 'Failed to send confirmation email',
          data: {
            error,
          },
        };
      }

      return {
        success: true,
        message: 'Confirmation email sent successfully',
        data,
      };
    } catch (error: any) {
      console.error('Email sending error:', error, error?.stack);
      return {
        success: false,
        message: 'Failed to send confirmation email',
        data: {
          error: error?.message || error,
          stack: error?.stack || null,
        },
      };
    }
  }

  /**
   * Send both notification and confirmation emails
   */
  static async sendContactFormEmails(formData: ContactFormData): Promise<{
    notification: EmailResponse;
    confirmation: EmailResponse;
  }> {
    const [notification, confirmation] = await Promise.allSettled([
      this.sendContactFormNotification(formData),
      this.sendContactFormConfirmation(formData),
    ]);

    return {
      notification: notification.status === 'fulfilled' ? notification.value : {
        success: false,
        message: 'Notification email failed',
      },
      confirmation: confirmation.status === 'fulfilled' ? confirmation.value : {
        success: false,
        message: 'Confirmation email failed',
      },
    };
  }

  /**
   * Test email functionality
   */
  static async testEmail(): Promise<EmailResponse> {
    try {
      const { data, error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || 'noreply@yourdomain.com',
        to: process.env.ADMIN_EMAIL || 'admin@yourdomain.com',
        subject: 'Test Email from Resend',
        html: '<p>This is a test email to verify Resend configuration.</p>',
      });

      if (error) {
        console.error('Resend test email error:', error);
        return {
          success: false,
          message: 'Test email failed',
          data: {
            error,
            // 'error' may not have a 'stack' property if it's an ErrorResponse, so only include if present
            stack: typeof error === 'object' && 'stack' in error ? (error as any).stack : null,
          },
        };
      }

      return {
        success: true,
        message: 'Test email sent successfully',
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Test email failed',
        data: error,
      };
    }
  }
}
