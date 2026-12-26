import Shell from "../_components/shell";
import { ContentProvider } from "../_components/store";

export default function PanelLayout({ children }) {
    return (
        <ContentProvider>
            <Shell>{children}</Shell>
        </ContentProvider>
    );
}
