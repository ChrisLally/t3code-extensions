import { Header } from "./Header";
import { useProjectFileQuery } from "~/components/files/projectFilesQueryState";
import { MarkdownDocument } from "./MarkdownDocument";
import { createOutline } from "./Reader";

export default function activate() {
  return createOutline(useProjectFileQuery, MarkdownDocument, Header);
}
