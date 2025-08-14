import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Link,
  Preview,
  Section,
  Row,
  Column,
  Hr,
} from '@react-email/components';

interface ContactFormEmailProps {
  name: string;
  email: string;
  number: string;
  cities: string;
  interest: string;
  message: string;
}

export const ContactFormEmail = ({
  name,
  email,
  number,
  cities,
  interest,
  message,
}: ContactFormEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>New Contact Form Submission from {name}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={headerText}>New Contact Form Submission</Text>
          </Section>
          
          <Section style={content}>
            <Text style={title}>Contact Details</Text>
            <Hr style={hr} />
            
            <Row>
              <Column>
                <Text style={label}>Name:</Text>
                <Text style={value}>{name}</Text>
              </Column>
            </Row>
            
            <Row>
              <Column>
                <Text style={label}>Email:</Text>
                <Text style={value}>{email}</Text>
              </Column>
            </Row>
            
            <Row>
              <Column>
                <Text style={label}>Phone Number:</Text>
                <Text style={value}>{number}</Text>
              </Column>
            </Row>
            
            <Row>
              <Column>
                <Text style={label}>City:</Text>
                <Text style={value}>{cities}</Text>
              </Column>
            </Row>
            
            <Row>
              <Column>
                <Text style={label}>Interest:</Text>
                <Text style={value}>{interest}</Text>
              </Column>
            </Row>
            
            <Hr style={hr} />
            
            <Text style={label}>Message:</Text>
            <Text style={messageText}>{message}</Text>
          </Section>
          
          <Section style={footer}>
            <Text style={footerText}>
              This email was sent from your website contact form.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export const ContactFormConfirmationEmail = ({
  name,
}: {
  name: string;
}) => {
  return (
    <Html>
      <Head />
      <Preview>Thank you for contacting us, {name}!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={headerText}>Thank You for Contacting Us</Text>
          </Section>
          
          <Section style={content}>
            <Text style={title}>Hello {name},</Text>
            
            <Text style={paragraph}>
              Thank you for reaching out to us! We have received your message and will get back to you as soon as possible.
            </Text>
            
            <Text style={paragraph}>
              We typically respond within 24-48 hours during business days.
            </Text>
            
            <Text style={paragraph}>
              If you have any urgent inquiries, please don't hesitate to call us directly.
            </Text>
          </Section>
          
          <Section style={footer}>
            <Text style={footerText}>
              Best regards,<br />
              The Step Events Team
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

// Styles
const main = {
  backgroundColor: '#ffffff',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  maxWidth: '560px',
};

const header = {
  backgroundColor: '#1f2937',
  padding: '20px',
  borderRadius: '8px 8px 0 0',
};

const headerText = {
  color: '#ffffff',
  fontSize: '24px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '0',
};

const content = {
  padding: '20px',
  backgroundColor: '#ffffff',
  border: '1px solid #e5e7eb',
  borderTop: 'none',
};

const title = {
  fontSize: '20px',
  fontWeight: 'bold',
  color: '#1f2937',
  margin: '0 0 16px 0',
};

const label = {
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#374151',
  margin: '8px 0 4px 0',
};

const value = {
  fontSize: '16px',
  color: '#1f2937',
  margin: '0 0 16px 0',
  padding: '8px 12px',
  backgroundColor: '#f9fafb',
  borderRadius: '4px',
};

const messageText = {
  fontSize: '16px',
  color: '#1f2937',
  margin: '8px 0 0 0',
  padding: '12px',
  backgroundColor: '#f9fafb',
  borderRadius: '4px',
  lineHeight: '1.6',
};

const paragraph = {
  fontSize: '16px',
  color: '#374151',
  lineHeight: '1.6',
  margin: '0 0 16px 0',
};

const hr = {
  borderColor: '#e5e7eb',
  margin: '20px 0',
};

const footer = {
  padding: '20px',
  backgroundColor: '#f9fafb',
  border: '1px solid #e5e7eb',
  borderTop: 'none',
  borderRadius: '0 0 8px 8px',
};

const footerText = {
  fontSize: '14px',
  color: '#6b7280',
  textAlign: 'center' as const,
  margin: '0',
};
