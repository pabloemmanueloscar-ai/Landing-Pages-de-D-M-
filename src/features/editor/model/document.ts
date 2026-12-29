export const EDITOR_DOCUMENT_VERSION = 1 as const;

export type Frame = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type NodeBase = {
  id: string;
  name: string;
  frame: Frame;
  rotation: number;
  visible: boolean;
  locked: boolean;
};

export type FrameNode = NodeBase & {
  kind: "frame";
  fill: string;
  children: EditorNode[];
};

export type TextNode = NodeBase & {
  kind: "text";
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: 400 | 500 | 600 | 700;
  color: string;
  textAlign: "left" | "center" | "right";
};

export type ShapeNode = NodeBase & {
  kind: "shape";
  shape: "rectangle" | "ellipse";
  fill: string;
  borderRadius: number;
};

export type ImageNode = NodeBase & {
  kind: "image";
  assetId: string | null;
  alt: string;
  fit: "cover" | "contain";
};

export type EditorNode = FrameNode | TextNode | ShapeNode | ImageNode;

export type EditorDocument = {
  schemaVersion: typeof EDITOR_DOCUMENT_VERSION;
  id: string;
  name: string;
  viewport: { width: number; height: number; background: string };
  nodes: EditorNode[];
};

export function createEmptyDocument(id = "untitled"): EditorDocument {
  return {
    schemaVersion: EDITOR_DOCUMENT_VERSION,
    id,
    name: "Página sin título",
    viewport: { width: 1440, height: 1000, background: "#090B12" },
    nodes: [],
  };
}
