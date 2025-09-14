import React from "react";

interface IcebreakerGeneratorProps {
  icebreaker: string;
}

const IcebreakerGenerator: React.FC<IcebreakerGeneratorProps> = ({
  icebreaker,
}) => <div style={{ marginTop: 16, color: "#555" }}>{icebreaker}</div>;

export default IcebreakerGenerator;
