import { CSSProperties } from "react";
import { Body, Container, Head, Html, Section, Text } from "react-email";
import { EmailHeader } from "../components/FEU/EmailHeader";
import { EmailFooter } from "../components/FEU/EmailFooter";

const ContactFormFeedback = () => {
  return (
    <Html>
      <Head>
        <style>
          {`
                  @media only screen and (max-width: 600px) {
                      .text-container {
                      padding: 0 40px;
                      }
          
                      .column-stack {
                      display: block !important;
                      width: 100% !important;
                      margin-bottom: 34px;
                      }

                      .platform-link-container {
                      margin-bottom: 16px;
                      }
                      
                      .footer-img {
                      width: 37px !important;
                      }
  
                      .footer-text {
                      font-size: 13px !important;
                      }
                  }
              `}
        </style>
      </Head>
      <Body style={body}>
        <Container style={container}>
          <Section>
            <EmailHeader />
            <Container className="text-container">
              <Text style={{ ...text, ...bold }}>Dear Learner,</Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                Thank you for contacting us.
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                A member of our team will review your request and contact you
                within 24 hours. Our managers will do their best to assist you
                with any questions or issues you may encounter while taking our
                courses.
              </Text>
            </Container>
            <EmailFooter />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default ContactFormFeedback;

const body = {
  fontFamily: "Noto, serif",
};

const container = {
  margin: "0 auto",
  padding: "0 0 48px",
  marginBottom: "64px",
};

const text: CSSProperties = {
  color: "#001949",
  fontSize: 14,
  textAlign: "center",
  fontWeight: 400,
  lineHeight: 1.2,
};

const bold = {
  fontWeight: 600,
};

const fontSizeMedium = {
  fontSize: 14,
};
