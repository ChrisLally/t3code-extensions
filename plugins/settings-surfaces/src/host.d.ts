declare module "~/plugins/SettingsPageSurface" {
  export function SettingsPageSurface(props: {
    page: import("./pages").PageId;
    active: boolean;
  }): import("react").ReactNode;
}
