import { CSSProperties } from "react";
import { Body, Container, Head, Html, Section, Text } from "react-email";
import { EmailHeader } from "../components/FEU/EmailHeader";
import { EmailFooter } from "../components/FEU/EmailFooter";

const PasswordRecoveryCode = () => {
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
                Your password recovery code is:
              </Text>
              <Text style={{ ...text, ...bold, letterSpacing: 3.5 }}>
                {"{code}"}
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                Please use this code to reset your password.
              </Text>
            </Container>
            <EmailFooter />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default PasswordRecoveryCode;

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
  fontSize: 16,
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

