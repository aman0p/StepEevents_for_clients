import { NextRequest, NextResponse } from 'next/server';
import { validateContactForm } from '@/lib/schemas/contact';
import { ResendMailerService } from '@/lib/services/resend-mailer';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate form data using Zod
    const validation = validateContactForm(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // Send emails using Resend
    const emailResults = await ResendMailerService.sendContactFormEmails(validation.data);

    // Check if both emails were sent successfully
    const notificationSuccess = emailResults.notification.success;
    const confirmationSuccess = emailResults.confirmation.success;

    if (notificationSuccess && confirmationSuccess) {
      return NextResponse.json(
        {
          success: true,
          message: 'Contact form submitted successfully. We will get back to you soon!',
          data: {
            notification: emailResults.notification.message,
            confirmation: emailResults.confirmation.message,
          },
        },
        { status: 200 }
      );
    } else if (notificationSuccess) {
      // Admin notification sent but confirmation failed
      return NextResponse.json(
        {
          success: true,
          message: 'Contact form submitted successfully. We will get back to you soon!',
          warning: 'Confirmation email could not be sent.',
          data: {
            notification: emailResults.notification.message,
            confirmation: emailResults.confirmation.message,
          },
        },
        { status: 200 }
      );
    } else {
      // Both emails failed
      return NextResponse.json(
        {
          success: false,
          message: 'Failed to send emails. Please try again later.',
          data: {
            notification: emailResults.notification.message,
            confirmation: emailResults.confirmation.message,
          },
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Contact form API error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error. Please try again later.',
      },
      { status: 500 }
    );
  }
}

// Test endpoint for email functionality
export async function GET() {
  try {
    const testResult = await ResendMailerService.testEmail();
    
    if (testResult.success) {
      return NextResponse.json(
        {
          success: true,
          message: 'Email service is working correctly',
          data: testResult.data,
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: 'Email service test failed',
          error: testResult.message,
          data: testResult.data,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Email test error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Email service test failed',
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
