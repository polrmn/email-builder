import { Section, Text, Hr } from "react-email";

export const EmailHeader = () => {
  return (
    <Section>
      <Text style={{ ...text, ...bold, ...colorRed, ...textTransformUppercase, marginBottom: "8px" }}>
        First European University
      </Text>
      <Text style={{ ...text, ...fontSizeMedium, ...textTransformUppercase, marginTop: "0px" }}>
        Online Courses
      </Text>
      <Hr style={hr} />
    </Section>
  );
};

const text = { color: "#001949", fontSize: 16, textAlign: "center" as const, fontWeight: 400, lineHeight: 1.2 };
const bold = { fontWeight: 600 };
const colorRed = { color: "#5f1314" };
const textTransformUppercase = { textTransform: "uppercase" as const };
const fontSizeMedium = { fontSize: 16 };
const hr = { height: "2px", backgroundColor: "#5d6977", borderTop: "none", borderRadius: 20, width: "80%", margin: "0 auto" };
