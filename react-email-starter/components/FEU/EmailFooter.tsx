import { Row, Column, Link, Text, Hr, Img, Container } from "react-email";

export const EmailFooter = () => {
  return (
    <>
      <Hr style={hr} />
      <Container style={{ padding: "0 40px" }}>
        <Text style={{ ...text, ...fontSizeMedium }}>
          If you need any assistance, feel free to contact our support team.
        </Text>
        <Text style={{ ...text, ...fontSizeMedium }}>
          <span style={{ ...bold }}>Kind regards,</span>
          <br />
          Admissions Team
          <br />
          Online Learning - First European University
        </Text>{" "}
      </Container>

      <Row style={{ padding: "16px 85px 0" }}>
        <Column
          className="column-stack platform-link-container"
          style={{
            width: "33%",
            verticalAlign: "top" as const,
            textAlign: "center",
          }}
        >
          <Link
            href="https://courses.feu.com.ua"
            style={{
              ...footerPlatformLink,
              display: "inline-flex",
              alignItems: "center",
              margin: "0 auto",
            }}
          >
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1792500381/web-icon.png"
              alt="Web"
              width="18"
              height="18"
              style={{
                ...footerIcon,
                display: "inline-block",
                margin: 0,
                verticalAlign: "middle",
                marginRight: 10,
              }}
            />
            <span
              style={{
                ...footerText,
                ...bold,
                display: "inline-block",
                verticalAlign: "middle",
                margin: 0,
              }}
              className="footer-text"
            >
              Website
            </span>
          </Link>
        </Column>

        <Column
          className="column-stack platform-link-container"
          style={{
            width: "33%",
            verticalAlign: "top" as const,
            textAlign: "center",
          }}
        >
          <Link
            href="https://courses.feu.com.ua"
            style={{
              ...footerPlatformLink,
              display: "inline-flex",
              alignItems: "center",
              margin: "0 auto",
            }}
          >
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1792500381/apple-icon.png"
              alt="Apple"
              width="18"
              height="18"
              style={{
                ...footerIcon,
                display: "inline-block",
                margin: 0,
                verticalAlign: "middle",
                marginRight: 10,
              }}
            />
            <span
              style={{
                ...footerText,
                ...bold,
                display: "inline-block",
                verticalAlign: "middle",
                margin: 0,
              }}
              className="footer-text"
            >
              App Store
            </span>
          </Link>
        </Column>

        <Column
          className="column-stack platform-link-container"
          style={{
            width: "33%",
            verticalAlign: "top" as const,
            textAlign: "center",
          }}
        >
          <Link
            href="https://play.google.com/store/apps/details?id=io.ieucourses.app"
            style={{
              ...footerPlatformLink,
              display: "inline-flex",
              alignItems: "center",
              margin: "0 auto",
            }}
          >
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1792500381/playmarket-icon.png"
              alt="Google Play"
              width="18"
              height="18"
              style={{
                ...footerIcon,
                display: "inline-block",
                margin: 0,
                verticalAlign: "middle",
                marginRight: 10,
              }}
            />
            <span
              style={{
                ...footerText,
                ...bold,
                display: "inline-block",
                verticalAlign: "middle",
                margin: 0,
              }}
              className="footer-text"
            >
              Play Market
            </span>
          </Link>
        </Column>
      </Row>

      <Row style={{ padding: "16px 85px 0" }}>
        <Column
          className="column-stack"
          style={{ width: "33%", verticalAlign: "top" as const }}
        >
          <Link href="https://wa.me/+380964627777">
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1790154786/wa-icon.png"
              alt="Phone"
              width="27"
              height="27"
              style={footerIcon}
            />
            <Text style={footerText} className="footer-text">
              Phone <br />
              <span style={bold}>+380 96 462 7777</span>
            </Text>
          </Link>
        </Column>
        <Column
          className="column-stack"
          style={{ width: "33%", verticalAlign: "top" as const }}
        >
          <Link href="mailto:courses@feu.com.ua">
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1790154786/mail-icon.png"
              alt="Phone"
              width="27"
              height="27"
              style={footerIcon}
            />
            <Text style={footerText} className="footer-text">
              Email <br />
              <span style={bold}>courses@feu.com.ua</span>
            </Text>
          </Link>
        </Column>
        <Column
          className="column-stack"
          style={{ width: "33%", verticalAlign: "top" as const }}
        >
          <Link href="https://maps.app.goo.gl/ywU8UMncwwRAoHF77">
            <Img
              src="https://res.cloudinary.com/dpaefg8qt/image/upload/v1790154785/location-icon.png"
              alt="Phone"
              width="27"
              height="27"
              style={footerIcon}
            />
            <Text style={footerText} className="footer-text">
              Office <br />
              <span style={bold}>
                Academician Glushkova Avenue.42, Kyiv 03187
              </span>
            </Text>
          </Link>
        </Column>
      </Row>
    </>
  );
};

const bold = { fontWeight: 600 };
const text = {
  color: "#001949",
  fontSize: 14,
  textAlign: "center" as const,
  fontWeight: 400,
  lineHeight: 1.2,
};
const fontSizeMedium = { fontSize: 14 };
const hr = {
  height: "2px",
  backgroundColor: "#5d6977",
  borderTop: "none",
  borderRadius: 20,
  width: "80%",
  margin: "0 auto",
};
const footerText = {
  marginTop: 10,
  fontSize: 10,
  color: "#001949",
  lineHeight: 1.6,
  textAlign: "center" as const,
};
const footerIcon = {
  margin: "0 auto",
};

const footerPlatformLink = {};
