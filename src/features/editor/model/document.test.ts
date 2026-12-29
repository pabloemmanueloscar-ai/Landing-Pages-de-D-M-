import { describe, expect, it } from "vitest";
import { createEmptyDocument, EDITOR_DOCUMENT_VERSION } from "./document";

describe("createEmptyDocument", () => {
  it("creates an empty, versioned visual document", () => {
    const document = createEmptyDocument("page-1");

    expect(document.id).toBe("page-1");
    expect(document.schemaVersion).toBe(EDITOR_DOCUMENT_VERSION);
    expect(document.viewport).toEqual({ width: 1440, height: 1000, background: "#090B12" });
    expect(document.nodes).toEqual([]);
  });
});
