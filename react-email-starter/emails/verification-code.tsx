import { CSSProperties } from "react";
import { Body, Container, Head, Html, Section, Text } from "react-email";
import { EmailHeader } from "../components/FEU/EmailHeader";
import { EmailFooter } from "../components/FEU/EmailFooter";

const VerificationCode = () => {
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
              <Text style={{ ...text, ...bold }}>Dear Applicant,</Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                Thank you for your interest in our courses.
                <br />
                We are delighted to welcome you to a learning environment where
                knowledge opens new opportunities and helps you achieve your
                goals.
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                To complete your registration, please verify your email address
                by entering the 7-digit code below:
              </Text>
              <Text style={{ ...text, ...bold, letterSpacing: 3.5 }}>
                {"{code}"}
              </Text>
              <Text style={{ ...text, ...fontSizeSmall }}>
                This code is valid for 24 hours. Please do not share it with
                anyone.
              </Text>
              <Text style={{ ...text, ...fontSizeSmall }}>
                If you accidentally closed the page where the code is entered,
                simply click Sign In instead of Sign Up when you return. The
                code entry field will appear again, and you can use the same
                code within its 24-hour validity period.
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                If you did not create an account or believe this email was sent
                to you by mistake, please ignore this message. No further action
                is required.
              </Text>
            </Container>
            <EmailFooter />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default VerificationCode;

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

const fontSizeSmall = {
  fontSize: 14,
};
