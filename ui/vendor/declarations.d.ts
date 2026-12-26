// Only the symbols exported by these offline ESM bundles are available.
// The route declarations describe Forum's use of React Router v6.
declare module "*vendor/react-router-dom.mjs" {
    import type { AnchorHTMLAttributes, ReactElement, ReactNode } from "react";

    export interface RouteObject {
        path: string;
        element: ReactNode;
        children?: RouteObject[];
    }
    export interface Router {
        navigate(path: string, options?: { replace?: boolean }): Promise<void>;
        dispose(): void;
    }
    export function createBrowserRouter(routes: RouteObject[]): Router;
    export function createMemoryRouter(routes: RouteObject[], options?: { initialEntries?: string[] }): Router;
    export function RouterProvider(props: { router: Router }): ReactElement | null;
    export function Outlet(): ReactElement | null;
    export function Link(props: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string }): ReactElement;
    export function useParams(): Readonly<Record<string, string | undefined>>;
    export function useSearchParams(): [URLSearchParams, (params: URLSearchParams) => void];
    export function useMatch(path: string): { pathname: string; params: Record<string, string | undefined> } | null;
    export function useLocation(): Readonly<{ pathname: string; search: string; hash: string }>;
    export function useNavigate(): (path: string, options?: { replace?: boolean }) => void;
}

declare module "*vendor/lucide-react.mjs" {
    import type { ComponentType, SVGProps } from "react";
    type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: string | number; absoluteStrokeWidth?: boolean }>;
    export const AtSign: Icon;
    export const Bell: Icon;
    export const CheckIcon: Icon;
    export const ChevronLeft: Icon;
    export const ChevronRightIcon: Icon;
    export const CircleIcon: Icon;
    export const CornerUpLeft: Icon;
    export const EyeOff: Icon;
    export const Flag: Icon;
    export const Globe: Icon;
    export const Heart: Icon;
    export const House: Icon;
    export const Info: Icon;
    export const KeyRound: Icon;
    export const List: Icon;
    export const Lock: Icon;
    export const LogIn: Icon;
    export const LogOut: Icon;
    export const Mail: Icon;
    export const MessageSquare: Icon;
    export const MessagesSquare: Icon;
    export const Monitor: Icon;
    export const Moon: Icon;
    export const Pencil: Icon;
    export const Pin: Icon;
    export const Plus: Icon;
    export const Quote: Icon;
    export const Settings: Icon;
    export const Shield: Icon;
    export const Sun: Icon;
    export const Trash2: Icon;
    export const UserRound: Icon;
    export const Users: Icon;
    export const X: Icon;
}

declare module "*vendor/tailwind-merge.mjs" {
    export function twMerge(...classes: (string | undefined | null | false)[]): string;
}
declare module "*vendor/usehooks-ts.mjs" {
    import type { Dispatch, SetStateAction } from "react";
    export function useLocalStorage<T>(key: string, initial: T | (() => T)): [T, Dispatch<SetStateAction<T>>, () => void];
}
declare module "*vendor/dicebear--collection.mjs" {
    export interface Style { create: Function }
    export const glass: Style;
    export const identicon: Style;
}
declare module "*vendor/dicebear--core.mjs" {
    export function createAvatar(style: { create: Function }, options: {
        seed: string; size: number; scale: number; backgroundColor: string[];
    }): { toDataUri(): string };
}
declare module "react-dom/server" {
    export function renderToStaticMarkup(node: import("react").ReactNode): string;
}
