import { CSSProperties } from "react";
import { Body, Container, Head, Html, Section, Text } from "react-email";
import { EmailHeader } from "../components/FEU/EmailHeader";
import { EmailFooter } from "../components/FEU/EmailFooter";

const CourseCompletionCertificate = () => {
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
                Congratulations on completing the course
              </Text>
              <Text style={{ ...text, ...bold }}>{"{course name}"}</Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                Your certificate is attached to this email and is also available
                in your personal account at any time.
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                This course is also part of a broader course category. You can
                complete the full category and receive an additional certificate
                covering all four courses.
                <br />
                We also invite you to explore our other courses — you may find
                another programme that matches your interests or professional
                goals.
              </Text>
            </Container>
            <EmailFooter />
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default CourseCompletionCertificate;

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

