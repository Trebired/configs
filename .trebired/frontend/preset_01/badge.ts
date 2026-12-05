import { semantic, token } from "./tokens";

export const primitiveBadge = {
  background: token.frontend("tone-ink"),
  color: semantic.backgroundPage,
  fontSize: "10px",
  fontWeight: "700",
  offset: "6px",
  px: "4px",
  radius: "999px",
  ring: token.css `0 0 0 2px ${semantic.backgroundPage}`,
  size: "16px",
};
