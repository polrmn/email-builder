import { CSSProperties } from "react";
import {
  Body,
  Button,
  coldarkCold,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";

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
            <Img
              src="https://evxphwh.stripocdn.email/content/guids/CABINET_478108c4752682c51f13c8d82552cd6e28f2975e31e4deadeceeb7c9d0f26ba6/images/logowithbg.png"
              width={185}
              alt="IEU"
              style={logo}
            />
            <Hr style={hr} />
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
                890828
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
              <Text style={{ ...text, ...fontSizeMedium }}>
                If you need any assistance, feel free to contact our support
                team.
              </Text>
              <Text style={{ ...text, ...fontSizeMedium }}>
                <span style={{ ...bold }}>Kind regards,</span>
                <br />
                Admissions Team
                <br />
                Online Learning - International European University
              </Text>
            </Container>
            <Hr style={hr} />
            <Row style={{ padding: "16px 85px 0" }}>
              <Column className="column-stack" style={{ width: "33%" }}>
                <Link href="https://wa.me/35677215496">
                  <Img
                    src="https://evxphwh.stripocdn.email/content/guids/CABINET_478108c4752682c51f13c8d82552cd6e28f2975e31e4deadeceeb7c9d0f26ba6/images/emailwa_yKH.png"
                    alt="ieu courses"
                    width={24}
                    style={footerImg}
                    className="footer-img"
                  />
                  <Text style={footerText} className="footer-text">
                    Phone
                    <br />
                    <span style={bold}>+356 7721 5496</span>
                  </Text>
                </Link>
              </Column>
              <Column className="column-stack" style={{ width: "33%" }}>
                <Link href="mailto:info@ieu.edu.ua">
                  <Img
                    src="https://evxphwh.stripocdn.email/content/guids/CABINET_478108c4752682c51f13c8d82552cd6e28f2975e31e4deadeceeb7c9d0f26ba6/images/emailmail.png"
                    alt="ieu courses"
                    width={24}
                    style={footerImg}
                    className="footer-img"
                  />
                  <Text style={footerText} className="footer-text">
                    Email
                    <br />
                    <span style={bold}>info@ieu.edu.ua</span>
                  </Text>
                </Link>
              </Column>
              <Column className="column-stack" style={{ width: "33%" }}>
                <Link href="https://maps.app.goo.gl/XoPFsNMj3Xm38hpE8">
                  <Img
                    src="https://evxphwh.stripocdn.email/content/guids/CABINET_478108c4752682c51f13c8d82552cd6e28f2975e31e4deadeceeb7c9d0f26ba6/images/emailloc.png"
                    alt="ieu courses"
                    width={24}
                    style={footerImg}
                    className="footer-img"
                  />
                  <Text style={footerText} className="footer-text">
                    Office
                    <br />
                    <span style={bold}>151 triq Edgar Bernard</span>
                  </Text>
                </Link>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default VerificationCode;

const body = {
  fontFamily: "Inter, sans-serif",
};

const container = {
  margin: "0 auto",
  padding: "0 0 48px",
  marginBottom: "64px",
};

const logo = {
  paddingBottom: 20,
  margin: "0 auto",
};

const hr = {
  height: "2px",
  backgroundColor: "#BDC4D2",
  borderTop: "none",
  borderRadius: 20,
  width: "80%",
  margin: "0 auto",
};

const text: CSSProperties = {
  color: "#001949",
  fontSize: 17,
  textAlign: "center",
  fontWeight: 400,
  lineHeight: 1.2,
};

const bold = {
  fontWeight: 600,
};

const fontSizeMedium = {
  fontSize: 15,
};

const fontSizeSmall = {
  fontSize: 12,
};

const footerImg = {
  //   paddingBottom: 10,
  margin: "0 auto",
};

const footerText: CSSProperties = {
  marginTop: 10,
  fontSize: 8,
  color: "#7E8CA8",
  lineHeight: 1.6,
  textAlign: "center",
};
