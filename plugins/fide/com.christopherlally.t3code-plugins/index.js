// @t3-plugin-imports {"@base-ui/react/menu":["Menu"],"@base-ui/react/radio":["Radio"],"@base-ui/react/tabs":["Tabs"],"@clerk/react":["useAuth","useClerk"],"@effect/atom-react":["RegistryContext","useAtomMount","useAtomRefresh","useAtomValue"],"@t3tools/client-runtime/connection":["ConnectionTransientError"],"@t3tools/client-runtime/environment":["scopeProjectRef","scopeThreadRef"],"@t3tools/client-runtime/providerSkills":["resolveProviderSkillSourceKind"],"@t3tools/client-runtime/rpc":["EnvironmentRpcUnavailableError","isLostTransportCause"],"@t3tools/client-runtime/state/server":["agentMcpServerOffPatch"],"@t3tools/client-runtime/state/shared-settings":["T3_TOOLS_TITLE","alwaysAllowedCount"],"@t3tools/client-runtime/tools-settings":["ALL_AGENTS","GATEWAY_OFF_MESSAGES","MCP_SERVER_GROUP_LABELS","agentMcpServerList","classifyMcpServerGroup","configOf","formatAgentSourcesCompact","formatAgentSourcesDetail","gatewayOffImpact","groupMcpServers","isAgentMcpServerInT3","mcpFailureKey","mcpFailureSettingPath","mcpFailureSource","mcpFailuresInScope","mcpServerNote","offersMcpSignIn","projectCheckouts","projectMcpServerConfigs","saveMcpServerPatch"],"@t3tools/contracts/agentTools":["mcpServerTransportSummary","suggestMcpServerName"],"@t3tools/contracts/auth":["AuthFilesystemWriteScope","AuthSettingsWriteScope"],"@t3tools/contracts/baseSchemas":["ProjectId"],"@t3tools/contracts/environment":["repositoryGroupingDisplayNameOf","repositoryGroupingKeyOf"],"@t3tools/contracts/managedPolicy":["isManagedSettingPath"],"@t3tools/contracts/server":["resolveEnvironmentMachineKind"],"@t3tools/contracts/settings":["codexMcpToolApprovalKey"],"@t3tools/shared/agentTools":["isAgentMcpServerOff","isSkillDisabled"],"@t3tools/shared/markdownFrontmatter":["maskMarkdownFrontmatter"],"@t3tools/shared/path":["foldSearchText","isHostPath","normalizeProjectPathForComparison","resolveWorkspaceFilePath","workspaceRelativeFilePath"],"@tanstack/react-router":["Link","lazyRouteComponent","useBlocker","useLocation","useNavigate","useRouter"],"effect/Cause":[],"effect/Effect":[],"effect/Exit":[],"effect/Match":[],"effect/Option":[],"effect/Result":[],"effect/Schedule":[],"effect/Schema":[],"effect/ai/McpClient":[],"effect/ai/McpProtocol":[],"effect/ai/McpSchema":[],"effect/http/FetchHttpClient":[],"effect/http/HttpClient":[],"effect/reactivity/AsyncResult":[],"effect/reactivity/Atom":[],"effect/reactivity/AtomRegistry":[],"gt-react":["T","useGT","useMessages"],"react":["Children","Suspense","createContext","createElement","forwardRef","lazy","use","useCallback","useContext","useDeferredValue","useEffect","useId","useImperativeHandle","useLayoutEffect","useMemo","useRef","useState","useSyncExternalStore"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/cloud/publicConfig":["hasCloudPublicConfig"],"~/components/AppRouteModal":["AppRouteModalClose"],"~/components/EnvironmentMachineIcon":["EnvironmentMachineIcon"],"~/components/Icons":["AppleIcon","GitHubIcon","GoogleIcon"],"~/components/McpServerIcon":["McpServerIcon"],"~/components/ProjectFavicon":["ProjectFavicon","ProjectIconGlyph"],"~/components/RelativeTime":["RelativeTime"],"~/components/RenderErrorBoundary":["RenderErrorBoundary"],"~/components/T3Wordmark":["T3Wordmark"],"~/components/WorkspaceBreadcrumb":["WorkspaceBreadcrumb","WorkspaceBreadcrumbItem","WorkspaceBreadcrumbSeparator","WorkspaceBreadcrumbText"],"~/components/chat/McpSignInAction":["McpSessionSignIn"],"~/components/chat/McpSignInDialog":["useMcpSignInDialog"],"~/components/chat/ProviderInstanceIcon":["ProviderInstanceIcon"],"~/components/chat/markdownRenderer":["createMarkdownRenderer"],"~/components/chat/useProviderWorkspaceSnapshotRefresh":["useProviderWorkspaceSnapshotRefresh"],"~/components/clerk/T3ConnectAccountPages":["T3_CONNECT_ACCOUNT_PAGES"],"~/components/clerk/clerkLoadFailure":["useClerkLoadFailed"],"~/components/clerk/useT3ConnectAuthPrompt":["useT3ConnectAuthPrompt"],"~/components/files/fileSaveSessions":["changeFileSaveSession","dropFileDraft","saveOverChangedFile","useFileSaveSession"],"~/components/files/projectFilesQueryState":["getProjectFileContents","optimisticFileAtom","setProjectFileQueryData","useProjectFileQuery"],"~/components/mcp/logos/claude.png":["default"],"~/components/mcp/logos/muse.png":["default"],"~/components/mcp/mcpApps":["MCP_APPS"],"~/components/settings/FoldedSettingsSection":["FoldedSettingsSection"],"~/components/settings/McpServerDialog":["useMcpServerDialog"],"~/components/settings/RedactedSensitiveText":["RedactedSensitiveText"],"~/components/settings/SettingsGroup":["SettingsGroup"],"~/components/settings/SettingsScopeContext":["useSettingsScope"],"~/components/settings/SettingsScopeSentence":["EnvironmentScopeMenu"],"~/components/settings/ToolsSettingsPanel":["AgentIcons","AgentOption","EditControl","McpServerNoteBadge","McpServerTitle","RemoveMcpServer","ServerAddressText"],"~/components/settings/settingsLayout":["SettingsPageContainer","SettingsRow","SettingsSection"],"~/components/settings/settingsScopeAxis":["countProjectDisplayNames","selectProjectAxis","settingsScopeEnvironmentLabel"],"~/components/ui/alert-dialog":["AlertDialog","AlertDialogClose","AlertDialogDescription","AlertDialogFooter","AlertDialogHeader","AlertDialogPopup","AlertDialogTitle"],"~/components/ui/badge":["Badge"],"~/components/ui/button":["Button","InlineButton"],"~/components/ui/checkbox":["Checkbox"],"~/components/ui/combobox":["Combobox","ComboboxEmpty","ComboboxItem","ComboboxList","ComboboxPopup","ComboboxSearchInput","ComboboxTrigger"],"~/components/ui/dialog":["Dialog","DialogClose","DialogDescription","DialogFooter","DialogHeader","DialogPanel","DialogPopup","DialogTitle"],"~/components/ui/input":["Input"],"~/components/ui/input-group":["InputGroup","InputGroupAddon","InputGroupInput"],"~/components/ui/label":["Label"],"~/components/ui/menu":["Menu","MenuGroup","MenuGroupLabel","MenuItem","MenuPopup","MenuSeparator","MenuSub","MenuSubPopup","MenuTrigger"],"~/components/ui/radio-group":["RadioGroup"],"~/components/ui/refresh-icon":["RefreshIcon"],"~/components/ui/select":["Select","SelectButton","SelectContent","SelectItem","SelectPopup","SelectTrigger","SelectValue"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"],"~/components/ui/sidebar":["SidebarMenu","SidebarMenuButton","SidebarMenuItem"],"~/components/ui/skeleton":["Skeleton"],"~/components/ui/spinner":["Spinner"],"~/components/ui/switch":["Switch"],"~/components/ui/textarea":["Textarea"],"~/components/ui/toast":["stackedThreadToast","toastManager"],"~/components/ui/toggle-group":["Toggle","ToggleGroup","ToggleGroupItem"],"~/components/ui/tooltip":["Tooltip","TooltipPopup","TooltipTrigger"],"~/composerDraftStore":["useComposerDraftStore"],"~/editorPreferences":["useOpenInPreferredEditor"],"~/hooks/useHandleNewThread":["useHandleNewThread"],"~/hooks/useLocalStorage":["useLocalStorage"],"~/hooks/useSettings":["useClientSettings"],"~/hooks/useStableCallback":["useStableCallback"],"~/hooks/useTheme":["useTheme"],"~/lib/clientErrorReporting":["reportClientError"],"~/lib/sideChatPane":["resolveThreadOpenRoute"],"~/lib/utils":["cn","randomUUID"],"~/localApi":["ensureLocalApi"],"~/plugins/DialogSidebar":["DialogNavItem","DialogSidebar"],"~/plugins/SourceFileBrowser":["SourceCodeFile","SourceFileBrowser","SourcePreview"],"~/plugins/SourceFileHeader":["SourceFileHeader"],"~/plugins/ToolDetailDialog":["ToolDetailDialog","ToolDetailPopup"],"~/plugins/registry":["usePluginState"],"~/rpc/atomRegistry":["appAtomRegistry"],"~/state/entities":["readThreadShell","useProjects"],"~/state/environmentAtomList":["environmentAtomList","environmentIdsKey"],"~/state/environments":["useEnvironments"],"~/state/managedPolicy":["useManagedPolicy"],"~/state/presentation":["mcpFailuresByEnvironmentAtom"],"~/state/query":["formatEnvironmentQueryError","useEnvironmentQuery"],"~/state/server":["serverEnvironment"],"~/state/session":["useEnvironmentScope","useEnvironmentsWithScope"],"~/state/settingsWriter":["saveEnvironmentSettings"],"~/state/use-atom-command":["useAtomCommand"],"~/threadRoutes":["buildThreadRouteParams"]}
function __host(id) {
  const mod = globalThis.__t3PluginHost?.[id];
  if (!mod || typeof mod !== "object") throw Error("Missing host module " + id + ". Check hostModules and update the frontend.");
  return mod;
}
const __t3PluginFactory = ((e,{"Children":t,"Suspense":n,"createContext":r,"createElement":i,"forwardRef":a,"lazy":o,"use":s,"useCallback":c,"useContext":l,"useDeferredValue":u,"useEffect":d,"useId":f,"useImperativeHandle":p,"useLayoutEffect":m,"useMemo":h,"useRef":g,"useState":_,"useSyncExternalStore":v},{"Switch":y},{"Menu":b,"MenuGroup":x,"MenuGroupLabel":S,"MenuItem":C,"MenuPopup":w,"MenuSeparator":T,"MenuSub":E,"MenuSubPopup":D,"MenuTrigger":O},{"ensureLocalApi":k},{"DialogNavItem":A,"DialogSidebar":j},{"Menu":M},{"reportClientError":N},{"AppleIcon":ee,"GitHubIcon":te,"GoogleIcon":ne},{"RedactedSensitiveText":re},{"Button":P,"InlineButton":F},{"Fragment":I,"jsx":L,"jsxs":R},{"RegistryContext":ie,"useAtomMount":ae,"useAtomRefresh":oe,"useAtomValue":se},z,{"appAtomRegistry":ce},{"hasCloudPublicConfig":le},{"T3Wordmark":ue},{"Link":de,"lazyRouteComponent":fe,"useBlocker":pe,"useLocation":me,"useNavigate":he,"useRouter":ge},{"RenderErrorBoundary":_e},{"Dialog":ve,"DialogClose":ye,"DialogDescription":be,"DialogFooter":xe,"DialogHeader":Se,"DialogPanel":Ce,"DialogPopup":we,"DialogTitle":Te},{"Input":B},{"ProjectFavicon":Ee,"ProjectIconGlyph":De},{"Label":Oe},{"cn":ke,"randomUUID":Ae},V,je,H,Me,Ne,Pe,{"usePluginState":Fe},{"useLocalStorage":Ie},{"stackedThreadToast":Le,"toastManager":U},{"useStableCallback":Re},{"readThreadShell":ze,"useProjects":Be},{"repositoryGroupingDisplayNameOf":Ve,"repositoryGroupingKeyOf":He},{"SettingsPageContainer":Ue,"SettingsRow":We,"SettingsSection":Ge},{"Badge":Ke},{"AppRouteModalClose":qe},{"ProviderInstanceIcon":Je},{"ToolDetailDialog":Ye,"ToolDetailPopup":Xe},{"Skeleton":Ze},{"useTheme":Qe},{"Tooltip":$e,"TooltipPopup":et,"TooltipTrigger":tt},{"ConnectionTransientError":nt},{"EnvironmentRpcUnavailableError":rt,"isLostTransportCause":it},{"ProjectId":at},{"useSettingsScope":ot},{"countProjectDisplayNames":st,"selectProjectAxis":ct,"settingsScopeEnvironmentLabel":lt},{"ALL_AGENTS":ut,"GATEWAY_OFF_MESSAGES":dt,"MCP_SERVER_GROUP_LABELS":ft,"agentMcpServerList":pt,"classifyMcpServerGroup":mt,"configOf":ht,"formatAgentSourcesCompact":gt,"formatAgentSourcesDetail":_t,"gatewayOffImpact":vt,"groupMcpServers":yt,"isAgentMcpServerInT3":bt,"mcpFailureKey":xt,"mcpFailureSettingPath":St,"mcpFailureSource":Ct,"mcpFailuresInScope":wt,"mcpServerNote":Tt,"offersMcpSignIn":Et,"projectCheckouts":Dt,"projectMcpServerConfigs":Ot,"saveMcpServerPatch":kt},{"mcpServerTransportSummary":At,"suggestMcpServerName":jt},{"AuthFilesystemWriteScope":Mt,"AuthSettingsWriteScope":Nt},{"isManagedSettingPath":Pt},{"codexMcpToolApprovalKey":Ft},{"T3_TOOLS_TITLE":It,"alwaysAllowedCount":Lt},{"FoldedSettingsSection":Rt},{"scopeProjectRef":zt,"scopeThreadRef":Bt},{"agentMcpServerOffPatch":Vt},{"isAgentMcpServerOff":Ht,"isSkillDisabled":Ut},{"T":W,"useGT":Wt,"useMessages":Gt},{"resolveThreadOpenRoute":Kt},{"buildThreadRouteParams":qt},{"useManagedPolicy":Jt},{"formatEnvironmentQueryError":Yt,"useEnvironmentQuery":Xt},{"serverEnvironment":Zt},{"saveEnvironmentSettings":Qt},{"useEnvironmentScope":$t,"useEnvironmentsWithScope":en},{"useAtomCommand":tn},{"mcpFailuresByEnvironmentAtom":nn},{"McpSessionSignIn":rn},{"useMcpSignInDialog":an},on,sn,{"McpServerIcon":cn},{"Select":ln,"SelectButton":un,"SelectContent":dn,"SelectItem":fn,"SelectPopup":pn,"SelectTrigger":mn,"SelectValue":hn},{"SharedTooltipTrigger":gn},{"Spinner":_n},{"useMcpServerDialog":vn},{"AgentIcons":yn,"AgentOption":bn,"EditControl":xn,"McpServerNoteBadge":Sn,"McpServerTitle":Cn,"RemoveMcpServer":wn,"ServerAddressText":Tn},{"Checkbox":En},Dn,{"SidebarMenu":On,"SidebarMenuButton":kn,"SidebarMenuItem":An},jn,Mn,{"useAuth":Nn,"useClerk":Pn},{"useClerkLoadFailed":Fn},{"useT3ConnectAuthPrompt":In},{"T3_CONNECT_ACCOUNT_PAGES":Ln},{"AlertDialog":Rn,"AlertDialogClose":zn,"AlertDialogDescription":Bn,"AlertDialogFooter":Vn,"AlertDialogHeader":Hn,"AlertDialogPopup":Un,"AlertDialogTitle":Wn},{"Textarea":Gn},{"RefreshIcon":Kn},qn,Jn,Yn,Xn,{"createMarkdownRenderer":Zn},{"SourceCodeFile":Qn,"SourceFileBrowser":$n,"SourcePreview":er},{"maskMarkdownFrontmatter":tr},{"Toggle":nr,"ToggleGroup":rr,"ToggleGroupItem":ir},{"Combobox":ar,"ComboboxEmpty":or,"ComboboxItem":sr,"ComboboxList":cr,"ComboboxPopup":lr,"ComboboxSearchInput":ur,"ComboboxTrigger":dr},{"WorkspaceBreadcrumb":fr,"WorkspaceBreadcrumbItem":pr,"WorkspaceBreadcrumbSeparator":mr,"WorkspaceBreadcrumbText":hr},{"useEnvironments":gr},{"useComposerDraftStore":_r},{"useHandleNewThread":vr},{"Tabs":yr},{"SourceFileHeader":br},{"useClientSettings":xr},{"resolveEnvironmentMachineKind":Sr},{"EnvironmentScopeMenu":Cr},{"foldSearchText":wr,"isHostPath":Tr,"normalizeProjectPathForComparison":Er,"resolveWorkspaceFilePath":Dr,"workspaceRelativeFilePath":Or},{"EnvironmentMachineIcon":kr},{"environmentAtomList":Ar,"environmentIdsKey":jr},{"MCP_APPS":Mr},{"RelativeTime":Nr},{"default":Pr},{"default":Fr},{"Radio":Ir},{"RadioGroup":Lr},{"resolveProviderSkillSourceKind":Rr},{"changeFileSaveSession":zr,"dropFileDraft":Br,"saveOverChangedFile":Vr,"useFileSaveSession":Hr},{"getProjectFileContents":Ur,"optimisticFileAtom":Wr,"setProjectFileQueryData":Gr,"useProjectFileQuery":Kr},{"useProviderWorkspaceSnapshotRefresh":qr},{"useOpenInPreferredEditor":Jr},{"InputGroup":Yr,"InputGroupAddon":Xr,"InputGroupInput":Zr},{"SettingsGroup":Qr}) => {




























































































































// \0rolldown/runtime.js
var $r = Object.defineProperty, G = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, ei = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) $r(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || $r(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, ti = "/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-space-y-reverse:0;--tw-space-x-reverse:0;--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\";--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%}}}@layer utilities.fide{.\\@container\\/gateway{container:gateway/inline-size}.\\@container\\/heading{container:heading/inline-size}.\\@container\\/row{container:row/inline-size}.\\@container\\/skills{container:skills/inline-size}.\\@container\\/tool-app{container:tool-app/inline-size}.\\@container\\/tools-table{container:tools-table/inline-size}.\\@container{container-type:inline-size}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.\\!relative{position:relative!important}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.top-0{top:0}.top-1\\/2{top:50%}.right-4{right:calc(var(--spacing,.25rem) * 4)}.isolate{isolation:isolate}.z-1{z-index:1}.z-10{z-index:10}.z-30{z-index:30}.order-last{order:9999}.col-span-full{grid-column:1/-1}.col-start-1{grid-column-start:1}.col-start-2{grid-column-start:2}.row-span-2{grid-row:span 2/span 2}.row-span-3{grid-row:span 3/span 3}.row-start-1{grid-row-start:1}.row-start-2{grid-row-start:2}.row-start-3{grid-row-start:3}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.m-0\\!{margin:0!important}.mx-auto{margin-inline:auto}.ms-1{margin-inline-start:var(--spacing,.25rem)}.ms-2{margin-inline-start:calc(var(--spacing,.25rem) * 2)}.ms-auto{margin-inline-start:auto}.-me-0\\.5{margin-inline-end:calc(var(--spacing,.25rem) * -.5)}.-me-2{margin-inline-end:calc(var(--spacing,.25rem) * -2)}.me-1{margin-inline-end:var(--spacing,.25rem)}.me-auto{margin-inline-end:auto}.mt-0\\.5{margin-top:calc(var(--spacing,.25rem) * .5)}.mt-1{margin-top:var(--spacing,.25rem)}.mt-1\\.5{margin-top:calc(var(--spacing,.25rem) * 1.5)}.mt-2{margin-top:calc(var(--spacing,.25rem) * 2)}.mt-3{margin-top:calc(var(--spacing,.25rem) * 3)}.mt-4{margin-top:calc(var(--spacing,.25rem) * 4)}.mt-5{margin-top:calc(var(--spacing,.25rem) * 5)}.mt-6{margin-top:calc(var(--spacing,.25rem) * 6)}.mt-8{margin-top:calc(var(--spacing,.25rem) * 8)}.mt-auto{margin-top:auto}.-mr-2{margin-right:calc(var(--spacing,.25rem) * -2)}.mb-1{margin-bottom:var(--spacing,.25rem)}.mb-2{margin-bottom:calc(var(--spacing,.25rem) * 2)}.mb-2\\.5{margin-bottom:calc(var(--spacing,.25rem) * 2.5)}.mb-4{margin-bottom:calc(var(--spacing,.25rem) * 4)}.-ml-2{margin-left:calc(var(--spacing,.25rem) * -2)}.ml-1\\.5{margin-left:calc(var(--spacing,.25rem) * 1.5)}.ml-\\[15px\\]{margin-left:15px}.ml-\\[22px\\]{margin-left:22px}.ml-auto{margin-left:auto}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.hidden\\!{display:none!important}.inline-flex{display:inline-flex}.table{display:table}.size-2{width:calc(var(--spacing,.25rem) * 2);height:calc(var(--spacing,.25rem) * 2)}.size-3{width:calc(var(--spacing,.25rem) * 3);height:calc(var(--spacing,.25rem) * 3)}.size-3\\.5{width:calc(var(--spacing,.25rem) * 3.5);height:calc(var(--spacing,.25rem) * 3.5)}.size-4{width:calc(var(--spacing,.25rem) * 4);height:calc(var(--spacing,.25rem) * 4)}.size-4\\.5{width:calc(var(--spacing,.25rem) * 4.5);height:calc(var(--spacing,.25rem) * 4.5)}.size-5{width:calc(var(--spacing,.25rem) * 5);height:calc(var(--spacing,.25rem) * 5)}.size-8{width:calc(var(--spacing,.25rem) * 8);height:calc(var(--spacing,.25rem) * 8)}.size-10{width:calc(var(--spacing,.25rem) * 10);height:calc(var(--spacing,.25rem) * 10)}.size-12{width:calc(var(--spacing,.25rem) * 12);height:calc(var(--spacing,.25rem) * 12)}.size-\\[60\\%\\]{width:60%;height:60%}.size-\\[70\\%\\]{width:70%;height:70%}.size-full{width:100%;height:100%}.h-3{height:calc(var(--spacing,.25rem) * 3)}.h-5{height:calc(var(--spacing,.25rem) * 5)}.h-7{height:calc(var(--spacing,.25rem) * 7)}.h-10{height:calc(var(--spacing,.25rem) * 10)}.h-11{height:calc(var(--spacing,.25rem) * 11)}.h-12{height:calc(var(--spacing,.25rem) * 12)}.h-52{height:calc(var(--spacing,.25rem) * 52)}.h-\\[1cap\\]{height:1cap}.h-\\[max\\(24rem\\,50vh\\)\\]{height:max(24rem,50vh)}.h-\\[min\\(704px\\,calc\\(100dvh-2rem\\)\\)\\]{height:min(704px,100dvh - 2rem)}.h-auto{height:auto}.h-auto\\!{height:auto!important}.max-h-2\\/5{max-height:40%}.max-h-28{max-height:calc(var(--spacing,.25rem) * 28)}.max-h-44{max-height:calc(var(--spacing,.25rem) * 44)}.max-h-52{max-height:calc(var(--spacing,.25rem) * 52)}.max-h-64{max-height:calc(var(--spacing,.25rem) * 64)}.max-h-80{max-height:calc(var(--spacing,.25rem) * 80)}.max-h-\\[26rem\\]{max-height:26rem}.max-h-\\[45\\%\\]{max-height:45%}.max-h-\\[75vh\\]{max-height:75vh}.min-h-0{min-height:0}.min-h-7{min-height:calc(var(--spacing,.25rem) * 7)}.min-h-7\\.5{min-height:calc(var(--spacing,.25rem) * 7.5)}.min-h-8{min-height:calc(var(--spacing,.25rem) * 8)}.min-h-9{min-height:calc(var(--spacing,.25rem) * 9)}.min-h-10{min-height:calc(var(--spacing,.25rem) * 10)}.min-h-10\\.5{min-height:calc(var(--spacing,.25rem) * 10.5)}.min-h-11{min-height:calc(var(--spacing,.25rem) * 11)}.min-h-12{min-height:calc(var(--spacing,.25rem) * 12)}.min-h-20{min-height:calc(var(--spacing,.25rem) * 20)}.min-h-40{min-height:calc(var(--spacing,.25rem) * 40)}.min-h-80{min-height:calc(var(--spacing,.25rem) * 80)}.min-h-full{min-height:100%}.w-\\(--anchor-width\\){width:var(--anchor-width)}.w-0{width:0}.w-1\\/2{width:50%}.w-1\\/3{width:33.3333%}.w-1\\/4{width:25%}.w-2\\/3{width:66.6667%}.w-3\\/4{width:75%}.w-3\\/5{width:60%}.w-4{width:calc(var(--spacing,.25rem) * 4)}.w-36{width:calc(var(--spacing,.25rem) * 36)}.w-60{width:calc(var(--spacing,.25rem) * 60)}.w-64{width:calc(var(--spacing,.25rem) * 64)}.w-80{width:calc(var(--spacing,.25rem) * 80)}.w-auto{width:auto}.w-full{width:100%}.w-full\\!{width:100%!important}.max-w-1\\/2{max-width:50%}.max-w-2xl{max-width:var(--container-2xl,42rem)}.max-w-3xl{max-width:var(--container-3xl,48rem)}.max-w-40{max-width:calc(var(--spacing,.25rem) * 40)}.max-w-48{max-width:calc(var(--spacing,.25rem) * 48)}.max-w-56{max-width:calc(var(--spacing,.25rem) * 56)}.max-w-64{max-width:calc(var(--spacing,.25rem) * 64)}.max-w-72{max-width:calc(var(--spacing,.25rem) * 72)}.max-w-\\[45\\%\\]{max-width:45%}.max-w-\\[880px\\]{max-width:880px}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.max-w-full{max-width:100%}.max-w-lg{max-width:var(--container-lg,32rem)}.max-w-md{max-width:var(--container-md,28rem)}.max-w-none\\!{max-width:none!important}.max-w-sm{max-width:var(--container-sm,24rem)}.max-w-xs{max-width:var(--container-xs,20rem)}.min-w-0{min-width:0}.min-w-5{min-width:calc(var(--spacing,.25rem) * 5)}.min-w-24{min-width:calc(var(--spacing,.25rem) * 24)}.min-w-32{min-width:calc(var(--spacing,.25rem) * 32)}.min-w-40{min-width:calc(var(--spacing,.25rem) * 40)}.flex-1{flex:1}.flex-\\[1_1_10rem\\]{flex:10rem}.flex-auto{flex:auto}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.basis-40{flex-basis:calc(var(--spacing,.25rem) * 40)}.basis-48{flex-basis:calc(var(--spacing,.25rem) * 48)}.basis-64{flex-basis:calc(var(--spacing,.25rem) * 64)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-90{rotate:90deg}.cursor-auto{cursor:auto}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.cursor-zoom-in{cursor:zoom-in}.scroll-my-3{scroll-margin-block:calc(var(--spacing,.25rem) * 3)}.\\[scrollbar-gutter\\:stable\\]{scrollbar-gutter:stable}.scrollbar-gutter-both{scrollbar-gutter:stable both-edges}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-\\[auto_minmax\\(0\\,1fr\\)_40\\%\\]{grid-template-columns:auto minmax(0,1fr) 40%}.grid-cols-\\[clamp\\(14rem\\,35\\%\\,17rem\\)_minmax\\(0\\,1fr\\)\\]{grid-template-columns:clamp(14rem,35%,17rem) minmax(0,1fr)}.grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.grid-cols-\\[repeat\\(auto-fit\\,minmax\\(5rem\\,1fr\\)\\)\\]{grid-template-columns:repeat(auto-fit,minmax(5rem,1fr))}.grid-cols-subgrid{grid-template-columns:subgrid}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-0\\.5{gap:calc(var(--spacing,.25rem) * .5)}.gap-1{gap:var(--spacing,.25rem)}.gap-1\\.5{gap:calc(var(--spacing,.25rem) * 1.5)}.gap-2{gap:calc(var(--spacing,.25rem) * 2)}.gap-2\\.5{gap:calc(var(--spacing,.25rem) * 2.5)}.gap-3{gap:calc(var(--spacing,.25rem) * 3)}.gap-3\\.5{gap:calc(var(--spacing,.25rem) * 3.5)}.gap-4{gap:calc(var(--spacing,.25rem) * 4)}.gap-6{gap:calc(var(--spacing,.25rem) * 6)}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing,.25rem) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing,.25rem) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 2.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 2.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing,.25rem) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing,.25rem) * 6) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-px>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(1px * var(--tw-space-y-reverse));margin-block-end:calc(1px * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing,.25rem) * 2)}.gap-x-3{column-gap:calc(var(--spacing,.25rem) * 3)}.gap-x-4{column-gap:calc(var(--spacing,.25rem) * 4)}.gap-x-5{column-gap:calc(var(--spacing,.25rem) * 5)}.gap-x-8{column-gap:calc(var(--spacing,.25rem) * 8)}:where(.-space-x-1>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing,.25rem) * -1) * var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing,.25rem) * -1) * calc(1 - var(--tw-space-x-reverse)))}.gap-y-0\\.5{row-gap:calc(var(--spacing,.25rem) * .5)}.gap-y-1{row-gap:var(--spacing,.25rem)}.gap-y-1\\.5{row-gap:calc(var(--spacing,.25rem) * 1.5)}.gap-y-3{row-gap:calc(var(--spacing,.25rem) * 3)}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-border\\/50>:not(:last-child)){border-color:var(--contrast-border)}@supports (color:color-mix(in lab, red, red)){:where(.divide-border\\/50>:not(:last-child)){border-color:color-mix(in oklab, var(--contrast-border) 50%, transparent)}}:where(.divide-border\\/60>:not(:last-child)){border-color:var(--contrast-border)}@supports (color:color-mix(in lab, red, red)){:where(.divide-border\\/60>:not(:last-child)){border-color:color-mix(in oklab, var(--contrast-border) 60%, transparent)}}:where(.divide-foreground\\/8>:not(:last-child)){border-color:var(--contrast-foreground)}@supports (color:color-mix(in lab, red, red)){:where(.divide-foreground\\/8>:not(:last-child)){border-color:color-mix(in oklab, var(--contrast-foreground) 8%, transparent)}}.self-center{align-self:center}.self-start{align-self:flex-start}.justify-self-end{justify-self:flex-end}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible\\!{overflow:visible!important}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.rounded{border-radius:.25rem}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-none\\!{border-radius:0!important}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:calc(var(--radius) + 4px)}.rounded-xs{border-radius:var(--radius-xs,.125rem)}.rounded-t-xl{border-top-left-radius:calc(var(--radius) + 4px);border-top-right-radius:calc(var(--radius) + 4px)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0\\!{border-style:var(--tw-border-style)!important;border-width:0!important}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-border,.border-border\\/50{border-color:var(--contrast-border)}@supports (color:color-mix(in lab, red, red)){.border-border\\/50{border-color:color-mix(in oklab, var(--contrast-border) 50%, transparent)}}.border-border\\/70{border-color:var(--contrast-border)}@supports (color:color-mix(in lab, red, red)){.border-border\\/70{border-color:color-mix(in oklab, var(--contrast-border) 70%, transparent)}}.border-border\\/80{border-color:var(--contrast-border)}@supports (color:color-mix(in lab, red, red)){.border-border\\/80{border-color:color-mix(in oklab, var(--contrast-border) 80%, transparent)}}.border-destructive\\/40{border-color:var(--destructive)}@supports (color:color-mix(in lab, red, red)){.border-destructive\\/40{border-color:color-mix(in oklab, var(--destructive) 40%, transparent)}}.border-foreground\\/8{border-color:var(--contrast-foreground)}@supports (color:color-mix(in lab, red, red)){.border-foreground\\/8{border-color:color-mix(in oklab, var(--contrast-foreground) 8%, transparent)}}.border-foreground\\/10{border-color:var(--contrast-foreground)}@supports (color:color-mix(in lab, red, red)){.border-foreground\\/10{border-color:color-mix(in oklab, var(--contrast-foreground) 10%, transparent)}}.border-transparent{border-color:#0000}.bg-background{background-color:var(--background)}.bg-card{background-color:var(--card)}.bg-destructive\\/10{background-color:var(--destructive)}@supports (color:color-mix(in lab, red, red)){.bg-destructive\\/10{background-color:color-mix(in oklab, var(--destructive) 10%, transparent)}}.bg-foreground\\/\\[0\\.025\\]{background-color:var(--contrast-foreground)}@supports (color:color-mix(in lab, red, red)){.bg-foreground\\/\\[0\\.025\\]{background-color:color-mix(in oklab, var(--contrast-foreground) 2.5%, transparent)}}.bg-info{background-color:var(--info)}.bg-muted,.bg-muted\\/15{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.bg-muted\\/15{background-color:color-mix(in oklab, var(--muted) 15%, transparent)}}.bg-muted\\/20{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.bg-muted\\/20{background-color:color-mix(in oklab, var(--muted) 20%, transparent)}}.bg-muted\\/25{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.bg-muted\\/25{background-color:color-mix(in oklab, var(--muted) 25%, transparent)}}.bg-muted\\/30{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.bg-muted\\/30{background-color:color-mix(in oklab, var(--muted) 30%, transparent)}}.bg-muted\\/40{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.bg-muted\\/40{background-color:color-mix(in oklab, var(--muted) 40%, transparent)}}.bg-primary\\/10{background-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.bg-primary\\/10{background-color:color-mix(in oklab, var(--primary) 10%, transparent)}}.bg-transparent\\!{background-color:#0000!important}.bg-warning,.bg-warning\\/10{background-color:var(--warning)}@supports (color:color-mix(in lab, red, red)){.bg-warning\\/10{background-color:color-mix(in oklab, var(--warning) 10%, transparent)}}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0\\!{padding:0!important}.p-0\\.5{padding:calc(var(--spacing,.25rem) * .5)}.p-2{padding:calc(var(--spacing,.25rem) * 2)}.p-3{padding:calc(var(--spacing,.25rem) * 3)}.p-4{padding:calc(var(--spacing,.25rem) * 4)}.p-5{padding:calc(var(--spacing,.25rem) * 5)}.p-6{padding:calc(var(--spacing,.25rem) * 6)}.px-1{padding-inline:var(--spacing,.25rem)}.px-1\\.5{padding-inline:calc(var(--spacing,.25rem) * 1.5)}.px-2{padding-inline:calc(var(--spacing,.25rem) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing,.25rem) * 2.5)}.px-3{padding-inline:calc(var(--spacing,.25rem) * 3)}.px-4{padding-inline:calc(var(--spacing,.25rem) * 4)}.px-5{padding-inline:calc(var(--spacing,.25rem) * 5)}.px-6{padding-inline:calc(var(--spacing,.25rem) * 6)}.py-0\\.5{padding-block:calc(var(--spacing,.25rem) * .5)}.py-1{padding-block:var(--spacing,.25rem)}.py-1\\.5{padding-block:calc(var(--spacing,.25rem) * 1.5)}.py-2{padding-block:calc(var(--spacing,.25rem) * 2)}.py-2\\.5{padding-block:calc(var(--spacing,.25rem) * 2.5)}.py-3{padding-block:calc(var(--spacing,.25rem) * 3)}.py-3\\.5{padding-block:calc(var(--spacing,.25rem) * 3.5)}.py-4{padding-block:calc(var(--spacing,.25rem) * 4)}.py-5{padding-block:calc(var(--spacing,.25rem) * 5)}.py-6{padding-block:calc(var(--spacing,.25rem) * 6)}.ps-2{padding-inline-start:calc(var(--spacing,.25rem) * 2)}.ps-3{padding-inline-start:calc(var(--spacing,.25rem) * 3)}.ps-5{padding-inline-start:calc(var(--spacing,.25rem) * 5)}.ps-10{padding-inline-start:calc(var(--spacing,.25rem) * 10)}.pe-1{padding-inline-end:var(--spacing,.25rem)}.pe-2{padding-inline-end:calc(var(--spacing,.25rem) * 2)}.pe-8{padding-inline-end:calc(var(--spacing,.25rem) * 8)}.pt-2{padding-top:calc(var(--spacing,.25rem) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing,.25rem) * 2.5)}.pt-3{padding-top:calc(var(--spacing,.25rem) * 3)}.pt-4{padding-top:calc(var(--spacing,.25rem) * 4)}.pt-5{padding-top:calc(var(--spacing,.25rem) * 5)}.pr-2{padding-right:calc(var(--spacing,.25rem) * 2)}.pr-10{padding-right:calc(var(--spacing,.25rem) * 10)}.pb-1{padding-bottom:var(--spacing,.25rem)}.pb-2{padding-bottom:calc(var(--spacing,.25rem) * 2)}.pb-2\\.5{padding-bottom:calc(var(--spacing,.25rem) * 2.5)}.pb-3{padding-bottom:calc(var(--spacing,.25rem) * 3)}.pb-4{padding-bottom:calc(var(--spacing,.25rem) * 4)}.pb-5{padding-bottom:calc(var(--spacing,.25rem) * 5)}.pb-6{padding-bottom:calc(var(--spacing,.25rem) * 6)}.pb-10{padding-bottom:calc(var(--spacing,.25rem) * 10)}.pl-1\\.5{padding-left:calc(var(--spacing,.25rem) * 1.5)}.pl-4{padding-left:calc(var(--spacing,.25rem) * 4)}.text-center{text-align:center}.text-left{text-align:left}.text-start{text-align:start}.font-mono{font-family:var(--font-mono,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace)}.font-sans{font-family:var(--font-sans,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\")}.text-2xl{font-size:var(--text-2xl,1.5rem);line-height:var(--tw-leading,var(--text-2xl--line-height,calc(2 / 1.5)))}.text-2xs{font-size:.6875rem;line-height:var(--tw-leading,calc(1 / .6875))}.text-3xs{font-size:.625rem;line-height:var(--tw-leading,calc(.875 / .625))}.text-base{font-size:var(--text-base,1rem);line-height:var(--tw-leading,var(--text-base--line-height,calc(1.5 / 1)))}.text-lg{font-size:var(--text-lg,1.125rem);line-height:var(--tw-leading,var(--text-lg--line-height,calc(1.75 / 1.125)))}.text-sm{font-size:var(--text-sm,.875rem);line-height:var(--tw-leading,var(--text-sm--line-height,calc(1.25 / .875)))}.text-xl{font-size:var(--text-xl,1.25rem);line-height:var(--tw-leading,var(--text-xl--line-height,calc(1.75 / 1.25)))}.text-xs{font-size:var(--text-xs,.75rem);line-height:var(--tw-leading,var(--text-xs--line-height,calc(1 / .75)))}.leading-4{--tw-leading:calc(var(--spacing,.25rem) * 4);line-height:calc(var(--spacing,.25rem) * 4)}.leading-5{--tw-leading:calc(var(--spacing,.25rem) * 5);line-height:calc(var(--spacing,.25rem) * 5)}.leading-none{--tw-leading:1;line-height:1}.leading-normal{--tw-leading:var(--leading-normal,1.5);line-height:var(--leading-normal,1.5)}.leading-relaxed{--tw-leading:var(--leading-relaxed,1.625);line-height:var(--leading-relaxed,1.625)}.leading-snug{--tw-leading:var(--leading-snug,1.375);line-height:var(--leading-snug,1.375)}.font-bold{--tw-font-weight:var(--font-weight-bold,700);font-weight:var(--font-weight-bold,700)}.font-medium{--tw-font-weight:var(--font-weight-medium,500);font-weight:var(--font-weight-medium,500)}.font-normal{--tw-font-weight:var(--font-weight-normal,400);font-weight:var(--font-weight-normal,400)}.font-semibold{--tw-font-weight:var(--font-weight-semibold,600);font-weight:var(--font-weight-semibold,600)}.tracking-tight{--tw-tracking:var(--tracking-tight,-.025em);letter-spacing:var(--tracking-tight,-.025em)}.tracking-wider{--tw-tracking:var(--tracking-wider,.05em);letter-spacing:var(--tracking-wider,.05em)}.\\[overflow-wrap\\:anywhere\\]{overflow-wrap:anywhere}.break-words{overflow-wrap:break-word}.wrap-anywhere{overflow-wrap:anywhere}.break-all{word-break:break-all}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.text-amber-600{color:var(--color-amber-600,oklch(66.6% .179 58.318))}.text-blue-600{color:var(--color-blue-600,oklch(54.6% .245 262.881))}.text-cyan-600{color:var(--color-cyan-600,oklch(60.9% .126 221.723))}.text-destructive{color:var(--destructive)}.text-emerald-600{color:var(--color-emerald-600,oklch(59.6% .145 163.225))}.text-foreground{color:var(--contrast-foreground)}.text-fuchsia-600{color:var(--color-fuchsia-600,oklch(59.1% .293 322.896))}.text-gray-600{color:var(--color-gray-600,oklch(44.6% .03 256.802))}.text-green-600{color:var(--color-green-600,oklch(62.7% .194 149.214))}.text-indigo-600{color:var(--color-indigo-600,oklch(51.1% .262 276.966))}.text-info{color:var(--info)}.text-lime-600{color:var(--color-lime-600,oklch(64.8% .2 131.684))}.text-muted-foreground,.text-muted-foreground\\/70{color:var(--contrast-muted-foreground)}@supports (color:color-mix(in lab, red, red)){.text-muted-foreground\\/70{color:color-mix(in oklab, var(--contrast-muted-foreground) 70%, transparent)}}.text-muted-foreground\\/75{color:var(--contrast-muted-foreground)}@supports (color:color-mix(in lab, red, red)){.text-muted-foreground\\/75{color:color-mix(in oklab, var(--contrast-muted-foreground) 75%, transparent)}}.text-orange-600{color:var(--color-orange-600,oklch(64.6% .222 41.116))}.text-pink-600{color:var(--color-pink-600,oklch(59.2% .249 .584))}.text-primary{color:var(--primary)}.text-purple-600{color:var(--color-purple-600,oklch(55.8% .288 302.321))}.text-red-600{color:var(--color-red-600,oklch(57.7% .245 27.325))}.text-rose-600{color:var(--color-rose-600,oklch(58.6% .253 17.585))}.text-sky-600{color:var(--color-sky-600,oklch(58.8% .158 241.966))}.text-teal-600{color:var(--color-teal-600,oklch(60% .118 184.704))}.text-violet-600{color:var(--color-violet-600,oklch(54.1% .281 293.009))}.text-warning{color:var(--warning)}.text-warning-foreground{color:var(--warning-foreground)}.text-white{color:var(--color-white,#fff)}.text-yellow-600{color:var(--color-yellow-600,oklch(68.1% .162 75.834))}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.opacity-0{opacity:0}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow-none\\!{--tw-shadow:0 0 #0000!important;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)!important}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-card{--tw-ring-color:var(--card)}.ring-primary\\/70{--tw-ring-color:var(--primary)}@supports (color:color-mix(in lab, red, red)){.ring-primary\\/70{--tw-ring-color:color-mix(in oklab, var(--primary) 70%, transparent)}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-filter-none\\!{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.transition-\\[width\\,opacity\\]{transition-property:width,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function,cubic-bezier(.4, 0, .2, 1)));transition-duration:var(--tw-duration,var(--default-transition-duration,.15s))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function,cubic-bezier(.4, 0, .2, 1)));transition-duration:var(--tw-duration,var(--default-transition-duration,.15s))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function,cubic-bezier(.4, 0, .2, 1)));transition-duration:var(--tw-duration,var(--default-transition-duration,.15s))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function,cubic-bezier(.4, 0, .2, 1)));transition-duration:var(--tw-duration,var(--default-transition-duration,.15s))}.delay-150{transition-delay:.15s}.duration-150{--tw-duration:.15s;transition-duration:.15s}.ease-out{--tw-ease:var(--ease-out,cubic-bezier(0, 0, .2, 1));transition-timing-function:var(--ease-out,cubic-bezier(0, 0, .2, 1))}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}.\\[--popover\\:var\\(--background\\)\\]{--popover:var(--background)}.\\[-webkit-app-region\\:no-drag\\]{-webkit-app-region:no-drag}.ring-inset{--tw-ring-inset:inset}.group-focus-within\\/account\\:opacity-100:is(:where(.group\\/account):focus-within *){opacity:1}@media (hover:hover){.group-hover\\/account\\:opacity-100:is(:where(.group\\/account):hover *){opacity:1}.group-hover\\/workspace\\:w-5:is(:where(.group\\/workspace):hover *){width:calc(var(--spacing,.25rem) * 5)}.group-hover\\/workspace\\:opacity-100:is(:where(.group\\/workspace):hover *){opacity:1}}.group-data-checked\\:text-info:is(:where(.group)[data-checked] *){color:var(--info)}.marker\\:text-muted-foreground ::marker{color:var(--contrast-muted-foreground)}.marker\\:text-muted-foreground::marker{color:var(--contrast-muted-foreground)}.marker\\:text-muted-foreground ::-webkit-details-marker{color:var(--contrast-muted-foreground)}.marker\\:text-muted-foreground::-webkit-details-marker{color:var(--contrast-muted-foreground)}.after\\:pointer-events-none:after{content:var(--tw-content);pointer-events:none}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:inset-x-0:after{content:var(--tw-content);inset-inline:0}.after\\:bottom-0:after{content:var(--tw-content);bottom:0}.after\\:h-8:after{content:var(--tw-content);height:calc(var(--spacing,.25rem) * 8)}.after\\:bg-linear-to-b:after{content:var(--tw-content);--tw-gradient-position:to bottom}@supports (background-image:linear-gradient(in lab, red, red)){.after\\:bg-linear-to-b:after{--tw-gradient-position:to bottom in oklab}}.after\\:bg-linear-to-b:after{background-image:linear-gradient(var(--tw-gradient-stops))}.after\\:from-transparent:after{content:var(--tw-content);--tw-gradient-from:transparent;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.after\\:to-background:after{content:var(--tw-content);--tw-gradient-to:var(--background);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.first\\:rounded-t-xl:first-child{border-top-left-radius:calc(var(--radius) + 4px);border-top-right-radius:calc(var(--radius) + 4px)}.first\\:pt-0:first-child{padding-top:0}.last\\:rounded-b-xl:last-child{border-bottom-right-radius:calc(var(--radius) + 4px);border-bottom-left-radius:calc(var(--radius) + 4px)}.last\\:pb-0:last-child{padding-bottom:0}.empty\\:hidden:empty{display:none}@media (hover:hover){.hover\\:bg-accent\\/50:hover{background-color:var(--contrast-accent)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-accent\\/50:hover{background-color:color-mix(in oklab, var(--contrast-accent) 50%, transparent)}}.hover\\:bg-accent\\/60:hover{background-color:var(--contrast-accent)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-accent\\/60:hover{background-color:color-mix(in oklab, var(--contrast-accent) 60%, transparent)}}.hover\\:bg-foreground\\/5:hover{background-color:var(--contrast-foreground)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-foreground\\/5:hover{background-color:color-mix(in oklab, var(--contrast-foreground) 5%, transparent)}}.hover\\:bg-muted:hover,.hover\\:bg-muted\\/50:hover{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-muted\\/50:hover{background-color:color-mix(in oklab, var(--muted) 50%, transparent)}}.hover\\:text-foreground:hover{color:var(--contrast-foreground)}.hover\\:text-info:hover{color:var(--info)}.hover\\:underline:hover{text-decoration-line:underline}}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color:var(--contrast-ring)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--contrast-ring)}.focus-visible\\:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset:inset}.disabled\\:cursor-default:disabled{cursor:default}.disabled\\:text-muted-foreground:disabled{color:var(--contrast-muted-foreground)}.has-enabled\\:cursor-pointer:has(:enabled){cursor:pointer}.has-disabled\\:cursor-default:has(:disabled){cursor:default}.has-disabled\\:opacity-60:has(:disabled){opacity:.6}.aria-pressed\\:border-border[aria-pressed=true]{border-color:var(--contrast-border)}.aria-pressed\\:border-foreground[aria-pressed=true]{border-color:var(--contrast-foreground)}.aria-pressed\\:bg-muted[aria-pressed=true],.aria-pressed\\:bg-muted\\/40[aria-pressed=true]{background-color:var(--muted)}@supports (color:color-mix(in lab, red, red)){.aria-pressed\\:bg-muted\\/40[aria-pressed=true]{background-color:color-mix(in oklab, var(--muted) 40%, transparent)}}.aria-pressed\\:text-foreground[aria-pressed=true]{color:var(--contrast-foreground)}.data-active\\:bg-background[data-active]{background-color:var(--background)}.data-active\\:shadow-sm[data-active]{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.data-checked\\:border-info\\/60[data-checked]{border-color:var(--info)}@supports (color:color-mix(in lab, red, red)){.data-checked\\:border-info\\/60[data-checked]{border-color:color-mix(in oklab, var(--info) 60%, transparent)}}.data-checked\\:bg-info\\/5[data-checked]{background-color:var(--info)}@supports (color:color-mix(in lab, red, red)){.data-checked\\:bg-info\\/5[data-checked]{background-color:color-mix(in oklab, var(--info) 5%, transparent)}}.data-disabled\\:cursor-default[data-disabled]{cursor:default}.data-disabled\\:opacity-60[data-disabled]{opacity:.6}@media (prefers-reduced-motion:no-preference){.motion-safe\\:transition-shadow{transition-property:box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function,cubic-bezier(.4, 0, .2, 1)));transition-duration:var(--tw-duration,var(--default-transition-duration,.15s))}.motion-safe\\:duration-500{--tw-duration:.5s;transition-duration:.5s}}@media (prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media not all and (width>=48rem){.max-md\\:px-3{padding-inline:calc(var(--spacing,.25rem) * 3)}}@media (width>=40rem){.sm\\:me-auto{margin-inline-end:auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-\\[10rem_minmax\\(0\\,1fr\\)\\]{grid-template-columns:10rem minmax(0,1fr)}.sm\\:flex-row{flex-direction:row}.sm\\:gap-4{gap:calc(var(--spacing,.25rem) * 4)}.sm\\:px-4{padding-inline:calc(var(--spacing,.25rem) * 4)}}@media (width>=48rem){.md\\:mt-2{margin-top:calc(var(--spacing,.25rem) * 2)}.md\\:min-h-0{min-height:0}.md\\:w-\\[220px\\]{width:220px}.md\\:flex-col{flex-direction:column}.md\\:flex-row{flex-direction:row}.md\\:flex-nowrap{flex-wrap:nowrap}.md\\:overflow-y-auto{overflow-y:auto}.md\\:overscroll-contain{overscroll-behavior:contain}.md\\:rounded-s-xl{border-start-start-radius:calc(var(--radius) + 4px);border-end-start-radius:calc(var(--radius) + 4px)}.md\\:border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.md\\:p-8{padding:calc(var(--spacing,.25rem) * 8)}.md\\:px-6{padding-inline:calc(var(--spacing,.25rem) * 6)}.md\\:px-8{padding-inline:calc(var(--spacing,.25rem) * 8)}.md\\:py-8{padding-block:calc(var(--spacing,.25rem) * 8)}.md\\:pe-3{padding-inline-end:calc(var(--spacing,.25rem) * 3)}.md\\:pt-3{padding-top:calc(var(--spacing,.25rem) * 3)}.md\\:pt-7{padding-top:calc(var(--spacing,.25rem) * 7)}.md\\:pb-8{padding-bottom:calc(var(--spacing,.25rem) * 8)}}@media (width>=64rem){.lg\\:h-full{height:100%}.lg\\:min-h-0{min-height:0}.lg\\:w-72{width:calc(var(--spacing,.25rem) * 72)}.lg\\:flex-1{flex:1}.lg\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:justify-start{justify-content:flex-start}.lg\\:overflow-y-auto{overflow-y:auto}.lg\\:overscroll-contain{overscroll-behavior:contain}}@media (width>=80rem){.xl\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}@container not (width>=590px){.\\@max-\\[590px\\]\\:flex{display:flex}.\\@max-\\[590px\\]\\:hidden{display:none}.\\@max-\\[590px\\]\\:inline-flex{display:inline-flex}.\\@max-\\[590px\\]\\:min-h-11{min-height:calc(var(--spacing,.25rem) * 11)}.\\@max-\\[590px\\]\\:grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.\\@max-\\[590px\\]\\:border-0{border-style:var(--tw-border-style);border-width:0}}@container gateway not (width>=42rem){.\\@max-\\[42rem\\]\\/gateway\\:col-start-2{grid-column-start:2}.\\@max-\\[42rem\\]\\/gateway\\:row-span-2{grid-row:span 2/span 2}.\\@max-\\[42rem\\]\\/gateway\\:row-span-3{grid-row:span 3/span 3}.\\@max-\\[42rem\\]\\/gateway\\:row-start-1{grid-row-start:1}.\\@max-\\[42rem\\]\\/gateway\\:row-start-2{grid-row-start:2}.\\@max-\\[42rem\\]\\/gateway\\:row-start-3{grid-row-start:3}.\\@max-\\[42rem\\]\\/gateway\\:hidden{display:none}.\\@max-\\[42rem\\]\\/gateway\\:grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}}@container tools-table not (width>=42rem){.\\@max-\\[42rem\\]\\/tools-table\\:rounded-t-xl{border-top-left-radius:calc(var(--radius) + 4px);border-top-right-radius:calc(var(--radius) + 4px)}}@container gateway not (width>=42rem){.\\@max-\\[42rem\\]\\/gateway\\:empty\\:hidden:empty{display:none}}@container heading not (width>=34rem){.\\@max-\\[34rem\\]\\/heading\\:order-last{order:9999}.\\@max-\\[34rem\\]\\/heading\\:w-full{width:100%}.\\@max-\\[34rem\\]\\/heading\\:justify-end{justify-content:flex-end}.\\@max-\\[34rem\\]\\/heading\\:pb-2{padding-bottom:calc(var(--spacing,.25rem) * 2)}}@container skills not (width>=32rem){.\\@max-\\[32rem\\]\\/skills\\:flex{display:flex}.\\@max-\\[32rem\\]\\/skills\\:hidden{display:none}}@container tool-app not (width>=24rem){.\\@max-\\[24rem\\]\\/tool-app\\:col-span-full{grid-column:1/-1}.\\@max-\\[24rem\\]\\/tool-app\\:grid-cols-\\[minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1fr) auto}.\\@max-\\[24rem\\]\\/tool-app\\:pb-3{padding-bottom:calc(var(--spacing,.25rem) * 3)}}@container tool-app (width>=24rem){.\\@min-\\[24rem\\]\\/tool-app\\:grid-cols-\\[minmax\\(0\\,1fr\\)_10rem_auto\\]{grid-template-columns:minmax(0,1fr) 10rem auto}.\\@min-\\[24rem\\]\\/tool-app\\:pb-0{padding-bottom:0}.\\@min-\\[24rem\\]\\/tool-app\\:text-end{text-align:end}}@container row (width>=30rem){.\\@min-\\[30rem\\]\\/row\\:grid-cols-\\[32\\%_minmax\\(0\\,1fr\\)\\]{grid-template-columns:32% minmax(0,1fr)}.\\@min-\\[30rem\\]\\/row\\:gap-5{gap:calc(var(--spacing,.25rem) * 5)}}@container skills (width>=32rem){.\\@min-\\[32rem\\]\\/skills\\:col-span-full{grid-column:1/-1}.\\@min-\\[32rem\\]\\/skills\\:contents{display:contents}.\\@min-\\[32rem\\]\\/skills\\:grid{display:grid}.\\@min-\\[32rem\\]\\/skills\\:grid-cols-\\[25\\%_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:25% minmax(0,1fr) auto}.\\@min-\\[32rem\\]\\/skills\\:grid-cols-\\[25\\%_minmax\\(0\\,1fr\\)_fit-content\\(32\\%\\)_auto\\]{grid-template-columns:25% minmax(0,1fr) fit-content(32%) auto}.\\@min-\\[32rem\\]\\/skills\\:grid-cols-subgrid{grid-template-columns:subgrid}}@container (width>=32rem){.\\@min-\\[32rem\\]\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@container gateway (width>=42rem){.\\@min-\\[42rem\\]\\/gateway\\:col-span-full{grid-column:1/-1}}@container tools-table (width>=42rem){.\\@min-\\[42rem\\]\\/tools-table\\:col-span-full{grid-column:1/-1}.\\@min-\\[42rem\\]\\/tools-table\\:col-start-2{grid-column-start:2}.\\@min-\\[42rem\\]\\/tools-table\\:col-start-3{grid-column-start:3}.\\@min-\\[42rem\\]\\/tools-table\\:col-start-4{grid-column-start:4}.\\@min-\\[42rem\\]\\/tools-table\\:row-span-1{grid-row:span 1/span 1}.\\@min-\\[42rem\\]\\/tools-table\\:row-start-1{grid-row-start:1}}@container gateway (width>=42rem){.\\@min-\\[42rem\\]\\/gateway\\:grid{display:grid}.\\@min-\\[42rem\\]\\/gateway\\:hidden{display:none}}@container tools-table (width>=42rem){.\\@min-\\[42rem\\]\\/tools-table\\:block{display:block}.\\@min-\\[42rem\\]\\/tools-table\\:grid{display:grid}.\\@min-\\[42rem\\]\\/tools-table\\:hidden{display:none}}@container gateway (width>=42rem){.\\@min-\\[42rem\\]\\/gateway\\:grid-cols-\\[17rem_minmax\\(0\\,1fr\\)_5rem_max-content\\]{grid-template-columns:17rem minmax(0,1fr) 5rem max-content}.\\@min-\\[42rem\\]\\/gateway\\:grid-cols-\\[minmax\\(0\\,1\\.25fr\\)_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr) auto}.\\@min-\\[42rem\\]\\/gateway\\:grid-cols-\\[minmax\\(0\\,1fr\\)_minmax\\(10rem\\,1fr\\)_8rem_max-content\\]{grid-template-columns:minmax(0,1fr) minmax(10rem,1fr) 8rem max-content}.\\@min-\\[42rem\\]\\/gateway\\:grid-cols-\\[minmax\\(13rem\\,1fr\\)_minmax\\(10rem\\,1fr\\)_12rem_max-content\\]{grid-template-columns:minmax(13rem,1fr) minmax(10rem,1fr) 12rem max-content}.\\@min-\\[42rem\\]\\/gateway\\:grid-cols-subgrid{grid-template-columns:subgrid}}@container tools-table (width>=42rem){.\\@min-\\[42rem\\]\\/tools-table\\:grid-cols-\\[13rem_minmax\\(0\\,1fr\\)_max-content\\]{grid-template-columns:13rem minmax(0,1fr) max-content}.\\@min-\\[42rem\\]\\/tools-table\\:grid-cols-\\[13rem_minmax\\(0\\,1fr\\)_max-content_max-content\\]{grid-template-columns:13rem minmax(0,1fr) max-content max-content}.\\@min-\\[42rem\\]\\/tools-table\\:grid-cols-\\[13rem_minmax\\(0\\,1fr\\)_minmax\\(9rem\\,11\\.5rem\\)_max-content\\]{grid-template-columns:13rem minmax(0,1fr) minmax(9rem,11.5rem) max-content}.\\@min-\\[42rem\\]\\/tools-table\\:grid-cols-subgrid{grid-template-columns:subgrid}.\\@min-\\[42rem\\]\\/tools-table\\:items-center{align-items:center}.\\@min-\\[42rem\\]\\/tools-table\\:gap-x-4{column-gap:calc(var(--spacing,.25rem) * 4)}.\\@min-\\[42rem\\]\\/tools-table\\:py-1\\.5{padding-block:calc(var(--spacing,.25rem) * 1.5)}}.rtl\\:rotate-180:where(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)),[dir=rtl],[dir=rtl] *){rotate:180deg}.dark\\:text-amber-400:is(.dark,.dark *){color:var(--color-amber-400,oklch(82.8% .189 84.429))}.dark\\:text-blue-400:is(.dark,.dark *){color:var(--color-blue-400,oklch(70.7% .165 254.624))}.dark\\:text-cyan-400:is(.dark,.dark *){color:var(--color-cyan-400,oklch(78.9% .154 211.53))}.dark\\:text-emerald-400:is(.dark,.dark *){color:var(--color-emerald-400,oklch(76.5% .177 163.223))}.dark\\:text-fuchsia-400:is(.dark,.dark *){color:var(--color-fuchsia-400,oklch(74% .238 322.16))}.dark\\:text-gray-400:is(.dark,.dark *){color:var(--color-gray-400,oklch(70.7% .022 261.325))}.dark\\:text-green-400:is(.dark,.dark *){color:var(--color-green-400,oklch(79.2% .209 151.711))}.dark\\:text-indigo-400:is(.dark,.dark *){color:var(--color-indigo-400,oklch(67.3% .182 276.935))}.dark\\:text-lime-400:is(.dark,.dark *){color:var(--color-lime-400,oklch(84.1% .238 128.85))}.dark\\:text-orange-400:is(.dark,.dark *){color:var(--color-orange-400,oklch(75% .183 55.934))}.dark\\:text-pink-400:is(.dark,.dark *){color:var(--color-pink-400,oklch(71.8% .202 349.761))}.dark\\:text-purple-400:is(.dark,.dark *){color:var(--color-purple-400,oklch(71.4% .203 305.504))}.dark\\:text-red-400:is(.dark,.dark *){color:var(--color-red-400,oklch(70.4% .191 22.216))}.dark\\:text-rose-400:is(.dark,.dark *){color:var(--color-rose-400,oklch(71.2% .194 13.428))}.dark\\:text-sky-400:is(.dark,.dark *){color:var(--color-sky-400,oklch(74.6% .16 232.661))}.dark\\:text-teal-400:is(.dark,.dark *){color:var(--color-teal-400,oklch(77.7% .152 181.912))}.dark\\:text-violet-400:is(.dark,.dark *){color:var(--color-violet-400,oklch(70.2% .183 293.541))}.dark\\:text-yellow-400:is(.dark,.dark *){color:var(--color-yellow-400,oklch(85.2% .199 91.936))}@starting-style{.starting\\:opacity-0{opacity:0}}@media (pointer:coarse){.pointer-coarse\\:opacity-100{opacity:1}}.\\[\\&_a\\]\\:underline a{text-decoration-line:underline}.\\[\\&_a\\]\\:underline-offset-2 a{text-underline-offset:2px}.\\[\\&_code\\]\\:font-mono code{font-family:var(--font-mono,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace)}.\\[\\&_code\\]\\:text-2xs code{font-size:.6875rem;line-height:var(--tw-leading,calc(1 / .6875))}.\\[\\&_h1\\]\\:\\[margin\\:10px_0_5px\\] h1{margin:10px 0 5px}.\\[\\&_h1\\]\\:text-sm h1{font-size:var(--text-sm,.875rem);line-height:var(--tw-leading,var(--text-sm--line-height,calc(1.25 / .875)))}.\\[\\&_h1\\]\\:font-semibold h1{--tw-font-weight:var(--font-weight-semibold,600);font-weight:var(--font-weight-semibold,600)}.\\[\\&_h1\\]\\:text-foreground h1{color:var(--contrast-foreground)}.\\[\\&_h2\\]\\:\\[margin\\:10px_0_5px\\] h2{margin:10px 0 5px}.\\[\\&_h2\\]\\:text-sm h2{font-size:var(--text-sm,.875rem);line-height:var(--tw-leading,var(--text-sm--line-height,calc(1.25 / .875)))}.\\[\\&_h2\\]\\:font-semibold h2{--tw-font-weight:var(--font-weight-semibold,600);font-weight:var(--font-weight-semibold,600)}.\\[\\&_h2\\]\\:text-foreground h2{color:var(--contrast-foreground)}.\\[\\&_h3\\]\\:\\[margin\\:10px_0_5px\\] h3{margin:10px 0 5px}.\\[\\&_h3\\]\\:text-sm h3{font-size:var(--text-sm,.875rem);line-height:var(--tw-leading,var(--text-sm--line-height,calc(1.25 / .875)))}.\\[\\&_h3\\]\\:font-semibold h3{--tw-font-weight:var(--font-weight-semibold,600);font-weight:var(--font-weight-semibold,600)}.\\[\\&_h3\\]\\:text-foreground h3{color:var(--contrast-foreground)}.\\[\\&_ol\\]\\:\\[margin\\:6px_0_9px_18px\\] ol{margin:6px 0 9px 18px}.\\[\\&_p\\]\\:\\[margin\\:0_0_9px\\] p{margin:0 0 9px}.\\[\\&_p\\:last-child\\]\\:mb-0 p:last-child{margin-bottom:0}.\\[\\&_pre\\]\\:rounded-md pre{border-radius:calc(var(--radius) - 2px)}.\\[\\&_pre\\]\\:bg-muted pre{background-color:var(--muted)}.\\[\\&_pre\\]\\:p-3 pre{padding:calc(var(--spacing,.25rem) * 3)}.\\[\\&_pre\\]\\:text-2xs pre{font-size:.6875rem;line-height:var(--tw-leading,calc(1 / .6875))}.\\[\\&_pre\\]\\:wrap-anywhere pre{overflow-wrap:anywhere}.\\[\\&_pre\\]\\:whitespace-pre-wrap pre{white-space:pre-wrap}.\\[\\&_ul\\]\\:\\[margin\\:6px_0_9px_18px\\] ul{margin:6px 0 9px 18px}.\\[\\&\\>\\*\\]\\:pointer-events-auto>*,.\\[\\&\\>\\*\\:not\\(svg\\)\\]\\:pointer-events-auto>:not(svg){pointer-events:auto}.\\[\\&\\>button\\]\\:end-3>button{inset-inline-end:calc(var(--spacing,.25rem) * 3)}.\\[\\&\\>button\\]\\:top-3>button{top:calc(var(--spacing,.25rem) * 3)}@media (hover:none){.\\[\\@media\\(hover\\:none\\)\\]\\:opacity-100{opacity:1}}div:empty+.\\[div\\:empty\\+\\&\\]\\:block{display:block}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-space-x-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}", ni, ri = G((() => {
	ni = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim();
})), ii, ai = G((() => {
	ii = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
})), oi, si = G((() => {
	oi = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase());
})), ci, li = G((() => {
	si(), ci = (e) => {
		let t = oi(e);
		return t.charAt(0).toUpperCase() + t.slice(1);
	};
})), ui, di = G((() => {
	ui = {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round"
	};
})), fi, pi = G((() => {
	fi = (e) => {
		for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
		return !1;
	};
})), mi, hi = G((() => {
	di(), pi(), ri(), mi = a(({ color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, className: a = "", children: o, iconNode: s, ...c }, l) => i("svg", {
		ref: l,
		...ui,
		width: t,
		height: t,
		stroke: e,
		strokeWidth: r ? Number(n) * 24 / Number(t) : n,
		className: ni("lucide", a),
		...!o && !fi(c) && { "aria-hidden": "true" },
		...c
	}, [...s.map(([e, t]) => i(e, t)), ...Array.isArray(o) ? o : [o]]));
})), K, q = G((() => {
	ri(), ai(), li(), hi(), K = (e, t) => {
		let n = a(({ className: n, ...r }, a) => i(mi, {
			ref: a,
			iconNode: t,
			className: ni(`lucide-${ii(ci(e))}`, `lucide-${e}`, n),
			...r
		}));
		return n.displayName = ci(e), n;
	};
})), gi, _i, vi = G((() => {
	q(), gi = [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]], _i = K("arrow-up-right", gi);
})), yi, bi, xi = G((() => {
	q(), yi = [["path", {
		d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
		key: "3c2336"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]], bi = K("badge-check", yi);
})), Si, Ci, wi = G((() => {
	q(), Si = [["path", {
		d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",
		key: "1ah6g2"
	}], ["rect", {
		x: "14",
		y: "2",
		width: "8",
		height: "8",
		rx: "1",
		key: "88lufb"
	}]], Ci = K("blocks", Si);
})), Ti, Ei, Di = G((() => {
	q(), Ti = [["path", {
		d: "M12 7v14",
		key: "1akyts"
	}], ["path", {
		d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
		key: "ruj8y"
	}]], Ei = K("book-open", Ti);
})), Oi, ki, Ai = G((() => {
	q(), Oi = [
		["path", {
			d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
			key: "lc1i9w"
		}],
		["path", {
			d: "m7 16.5-4.74-2.85",
			key: "1o9zyk"
		}],
		["path", {
			d: "m7 16.5 5-3",
			key: "va8pkn"
		}],
		["path", {
			d: "M7 16.5v5.17",
			key: "jnp8gn"
		}],
		["path", {
			d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
			key: "8zsnat"
		}],
		["path", {
			d: "m17 16.5-5-3",
			key: "8arw3v"
		}],
		["path", {
			d: "m17 16.5 4.74-2.85",
			key: "8rfmw"
		}],
		["path", {
			d: "M17 16.5v5.17",
			key: "k6z78m"
		}],
		["path", {
			d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
			key: "1xygjf"
		}],
		["path", {
			d: "M12 8 7.26 5.15",
			key: "1vbdud"
		}],
		["path", {
			d: "m12 8 4.74-2.85",
			key: "3rx089"
		}],
		["path", {
			d: "M12 13.5V8",
			key: "1io7kd"
		}]
	], ki = K("boxes", Oi);
})), ji, Mi, Ni = G((() => {
	q(), ji = [
		["path", {
			d: "M12 10h.01",
			key: "1nrarc"
		}],
		["path", {
			d: "M12 14h.01",
			key: "1etili"
		}],
		["path", {
			d: "M12 6h.01",
			key: "1vi96p"
		}],
		["path", {
			d: "M16 10h.01",
			key: "1m94wz"
		}],
		["path", {
			d: "M16 14h.01",
			key: "1gbofw"
		}],
		["path", {
			d: "M16 6h.01",
			key: "1x0f13"
		}],
		["path", {
			d: "M8 10h.01",
			key: "19clt8"
		}],
		["path", {
			d: "M8 14h.01",
			key: "6423bh"
		}],
		["path", {
			d: "M8 6h.01",
			key: "1dz90k"
		}],
		["path", {
			d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",
			key: "cabbwy"
		}],
		["rect", {
			x: "4",
			y: "2",
			width: "16",
			height: "20",
			rx: "2",
			key: "1uxh74"
		}]
	], Mi = K("building", ji);
})), Pi, Fi, Ii = G((() => {
	q(), Pi = [
		["path", {
			d: "M8 2v4",
			key: "1cmpym"
		}],
		["path", {
			d: "M16 2v4",
			key: "4m81vk"
		}],
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "4",
			rx: "2",
			key: "1hopcy"
		}],
		["path", {
			d: "M3 10h18",
			key: "8toen8"
		}]
	], Fi = K("calendar", Pi);
})), Li, Ri, zi = G((() => {
	q(), Li = [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]], Ri = K("check", Li);
})), Bi, Vi, Hi = G((() => {
	q(), Bi = [["path", {
		d: "m6 9 6 6 6-6",
		key: "qrunsl"
	}]], Vi = K("chevron-down", Bi);
})), Ui, Wi, Gi = G((() => {
	q(), Ui = [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]], Wi = K("chevron-left", Ui);
})), Ki, qi, Ji = G((() => {
	q(), Ki = [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]], qi = K("chevron-right", Ki);
})), Yi, Xi, Zi = G((() => {
	q(), Yi = [["path", {
		d: "m7 15 5 5 5-5",
		key: "1hf1tw"
	}], ["path", {
		d: "m7 9 5-5 5 5",
		key: "sgt6xg"
	}]], Xi = K("chevrons-up-down", Yi);
})), Qi, $i, ea = G((() => {
	q(), Qi = [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["circle", {
			cx: "12",
			cy: "10",
			r: "3",
			key: "ilqhr7"
		}],
		["path", {
			d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662",
			key: "154egf"
		}]
	], $i = K("circle-user", Qi);
})), ta, na, ra = G((() => {
	q(), ta = [["path", {
		d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
		key: "p7xjir"
	}]], na = K("cloud", ta);
})), ia, aa, oa = G((() => {
	q(), ia = [
		["path", {
			d: "m18 16 4-4-4-4",
			key: "1inbqp"
		}],
		["path", {
			d: "m6 8-4 4 4 4",
			key: "15zrgr"
		}],
		["path", {
			d: "m14.5 4-5 16",
			key: "e7oirm"
		}]
	], aa = K("code-xml", ia);
})), sa, ca, la = G((() => {
	q(), sa = [["path", {
		d: "m16 18 6-6-6-6",
		key: "eg8j8"
	}], ["path", {
		d: "m8 6-6 6 6 6",
		key: "ppft3o"
	}]], ca = K("code", sa);
})), ua, da, fa = G((() => {
	q(), ua = [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]], da = K("copy", ua);
})), pa, ma, ha = G((() => {
	q(), pa = [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "M10 14 21 3",
			key: "gplh6r"
		}],
		["path", {
			d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
			key: "a6xqqp"
		}]
	], ma = K("external-link", pa);
})), ga, _a, va = G((() => {
	q(), ga = [["path", {
		d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
		key: "1nclc0"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]], _a = K("eye", ga);
})), ya, ba, xa = G((() => {
	q(), ya = [["path", {
		d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
		key: "1kt360"
	}]], ba = K("folder", ya);
})), Sa, Ca, wa = G((() => {
	q(), Sa = [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
			key: "13o1zl"
		}],
		["path", {
			d: "M2 12h20",
			key: "9i4pu4"
		}]
	], Ca = K("globe", Sa);
})), Ta, Ea, Da = G((() => {
	q(), Ta = [["path", {
		d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
		key: "1s6t7t"
	}], ["circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "w0ekpg"
	}]], Ea = K("key-round", Ta);
})), Oa, ka, Aa = G((() => {
	q(), Oa = [
		["path", {
			d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
			key: "zw3jo"
		}],
		["path", {
			d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
			key: "1wduqc"
		}],
		["path", {
			d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
			key: "kqbvx6"
		}]
	], ka = K("layers", Oa);
})), ja, Ma, Na = G((() => {
	q(), ja = [
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1",
			key: "1g98yp"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1",
			key: "6d4xhi"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1",
			key: "nxv5o0"
		}],
		["rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1",
			key: "1bb6yr"
		}]
	], Ma = K("layout-grid", ja);
})), Pa, Fa, Ia = G((() => {
	q(), Pa = [
		["path", {
			d: "M9 17H7A5 5 0 0 1 7 7h2",
			key: "8i5ue5"
		}],
		["path", {
			d: "M15 7h2a5 5 0 1 1 0 10h-2",
			key: "1b9ql8"
		}],
		["line", {
			x1: "8",
			x2: "16",
			y1: "12",
			y2: "12",
			key: "1jonct"
		}]
	], Fa = K("link-2", Pa);
})), La, Ra, za = G((() => {
	q(), La = [
		["path", {
			d: "M3 5h.01",
			key: "18ugdj"
		}],
		["path", {
			d: "M3 12h.01",
			key: "nlz23k"
		}],
		["path", {
			d: "M3 19h.01",
			key: "noohij"
		}],
		["path", {
			d: "M8 5h13",
			key: "1pao27"
		}],
		["path", {
			d: "M8 12h13",
			key: "1za7za"
		}],
		["path", {
			d: "M8 19h13",
			key: "m83p4d"
		}]
	], Ra = K("list", La);
})), Ba, Va, Ha = G((() => {
	q(), Ba = [
		["path", {
			d: "m10 17 5-5-5-5",
			key: "1bsop3"
		}],
		["path", {
			d: "M15 12H3",
			key: "6jk70r"
		}],
		["path", {
			d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
			key: "u53s6r"
		}]
	], Va = K("log-in", Ba);
})), Ua, Wa, Ga = G((() => {
	q(), Ua = [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	], Wa = K("log-out", Ua);
})), Ka, qa, Ja = G((() => {
	q(), Ka = [
		["path", {
			d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
			key: "1a0edw"
		}],
		["path", {
			d: "M12 22V12",
			key: "d0xqtd"
		}],
		["polyline", {
			points: "3.29 7 12 12 20.71 7",
			key: "ousv84"
		}],
		["path", {
			d: "m7.5 4.27 9 5.15",
			key: "1c824w"
		}]
	], qa = K("package", Ka);
})), Ya, Xa, Za = G((() => {
	q(), Ya = [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}], ["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}]], Xa = K("panel-left", Ya);
})), Qa, $a, eo = G((() => {
	q(), Qa = [["path", {
		d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "1a8usu"
	}], ["path", {
		d: "m15 5 4 4",
		key: "1mk7zo"
	}]], $a = K("pencil", Qa);
})), to, no, ro = G((() => {
	q(), to = [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]], no = K("plus", to);
})), io, ao, oo = G((() => {
	q(), io = [
		["path", {
			d: "M12 22v-5",
			key: "1ega77"
		}],
		["path", {
			d: "M15 8V2",
			key: "18g5xt"
		}],
		["path", {
			d: "M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z",
			key: "1xoxul"
		}],
		["path", {
			d: "M9 8V2",
			key: "14iosj"
		}]
	], ao = K("plug", io);
})), so, co, lo = G((() => {
	q(), so = [
		["path", {
			d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
			key: "v9h5vc"
		}],
		["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}],
		["path", {
			d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
			key: "3uifl3"
		}],
		["path", {
			d: "M8 16H3v5",
			key: "1cv678"
		}]
	], co = K("refresh-cw", so);
})), uo, fo, po = G((() => {
	q(), uo = [["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}], ["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}]], fo = K("rotate-ccw", uo);
})), mo, ho, go = G((() => {
	q(), mo = [["path", {
		d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
		key: "1p45f6"
	}], ["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}]], ho = K("rotate-cw", mo);
})), _o, vo, yo = G((() => {
	q(), _o = [
		["path", {
			d: "M15 12h-5",
			key: "r7krc0"
		}],
		["path", {
			d: "M15 8h-5",
			key: "1khuty"
		}],
		["path", {
			d: "M19 17V5a2 2 0 0 0-2-2H4",
			key: "zz82l3"
		}],
		["path", {
			d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
			key: "1ph1d7"
		}]
	], vo = K("scroll-text", _o);
})), bo, xo, So = G((() => {
	q(), bo = [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]], xo = K("search", bo);
})), Co, wo, To = G((() => {
	q(), Co = [["path", {
		d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
		key: "1i5ecw"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]], wo = K("settings", Co);
})), Eo, Do, Oo = G((() => {
	q(), Eo = [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]], Do = K("shield-check", Eo);
})), ko, Ao, jo = G((() => {
	q(), ko = [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}]], Ao = K("shield", ko);
})), Mo, No, Po = G((() => {
	q(), Mo = [
		["path", {
			d: "M10 5H3",
			key: "1qgfaw"
		}],
		["path", {
			d: "M12 19H3",
			key: "yhmn1j"
		}],
		["path", {
			d: "M14 3v4",
			key: "1sua03"
		}],
		["path", {
			d: "M16 17v4",
			key: "1q0r14"
		}],
		["path", {
			d: "M21 12h-9",
			key: "1o4lsq"
		}],
		["path", {
			d: "M21 19h-5",
			key: "1rlt1p"
		}],
		["path", {
			d: "M21 5h-7",
			key: "1oszz2"
		}],
		["path", {
			d: "M8 10v4",
			key: "tgpxqk"
		}],
		["path", {
			d: "M8 12H3",
			key: "a7s4jb"
		}]
	], No = K("sliders-horizontal", Mo);
})), Fo, Io, Lo = G((() => {
	q(), Fo = [
		["path", {
			d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",
			key: "slp6dd"
		}],
		["path", {
			d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
			key: "o0xfot"
		}],
		["path", {
			d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",
			key: "wn3emo"
		}]
	], Io = K("store", Fo);
})), Ro, zo, Bo = G((() => {
	q(), Ro = [["path", {
		d: "M12 19h8",
		key: "baeox8"
	}], ["path", {
		d: "m4 17 6-6-6-6",
		key: "1yngyt"
	}]], zo = K("terminal", Ro);
})), Vo, Ho, Uo = G((() => {
	q(), Vo = [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	], Ho = K("trash-2", Vo);
})), Wo, Go, Ko = G((() => {
	q(), Wo = [
		["path", {
			d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
			key: "1yyitq"
		}],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4",
			key: "nufk8"
		}],
		["line", {
			x1: "19",
			x2: "19",
			y1: "8",
			y2: "14",
			key: "1bvyxn"
		}],
		["line", {
			x1: "22",
			x2: "16",
			y1: "11",
			y2: "11",
			key: "1shjgl"
		}]
	], Go = K("user-plus", Wo);
})), qo, Jo, Yo = G((() => {
	q(), qo = [
		["path", {
			d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
			key: "1yyitq"
		}],
		["path", {
			d: "M16 3.128a4 4 0 0 1 0 7.744",
			key: "16gr8j"
		}],
		["path", {
			d: "M22 21v-2a4 4 0 0 0-3-3.87",
			key: "kshegd"
		}],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4",
			key: "nufk8"
		}]
	], Jo = K("users", qo);
})), Xo, Zo, Qo = G((() => {
	q(), Xo = [
		["path", {
			d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
			key: "q3hayz"
		}],
		["path", {
			d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06",
			key: "1go1hn"
		}],
		["path", {
			d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",
			key: "qlwsc0"
		}]
	], Zo = K("webhook", Xo);
})), $o, es, ts = G((() => {
	q(), $o = [
		["rect", {
			width: "8",
			height: "8",
			x: "3",
			y: "3",
			rx: "2",
			key: "by2w9f"
		}],
		["path", {
			d: "M7 11v4a2 2 0 0 0 2 2h4",
			key: "xkn7yn"
		}],
		["rect", {
			width: "8",
			height: "8",
			x: "13",
			y: "13",
			rx: "2",
			key: "1cgmvn"
		}]
	], es = K("workflow", $o);
})), ns, rs, is = G((() => {
	q(), ns = [["path", {
		d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
		key: "1ngwbx"
	}]], rs = K("wrench", ns);
})), J = G((() => {
	q(), vi(), xi(), wi(), Di(), Ai(), Ni(), Ii(), zi(), Hi(), Gi(), Ji(), Zi(), ea(), ra(), oa(), la(), fa(), ha(), va(), xa(), wa(), Da(), Aa(), Na(), Ia(), za(), Ha(), Ga(), Ja(), Za(), eo(), ro(), oo(), lo(), po(), go(), yo(), So(), To(), Oo(), jo(), Po(), Lo(), Bo(), Uo(), Ko(), Yo(), Qo(), ts(), is(), hi();
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/values/base64.js
function as(e) {
	var t = e.length;
	if (t % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
	var n = e.indexOf("=");
	n === -1 && (n = t);
	var r = n === t ? 0 : 4 - n % 4;
	return [n, r];
}
function os(e, t, n) {
	return (t + n) * 3 / 4 - n;
}
function ss(e) {
	for (var t, n = as(e), r = n[0], i = n[1], a = new ps(os(e, r, i)), o = 0, s = i > 0 ? r - 4 : r, c = 0; c < s; c += 4) t = fs[e.charCodeAt(c)] << 18 | fs[e.charCodeAt(c + 1)] << 12 | fs[e.charCodeAt(c + 2)] << 6 | fs[e.charCodeAt(c + 3)], a[o++] = t >> 16 & 255, a[o++] = t >> 8 & 255, a[o++] = t & 255;
	return i === 2 && (t = fs[e.charCodeAt(c)] << 2 | fs[e.charCodeAt(c + 1)] >> 4, a[o++] = t & 255), i === 1 && (t = fs[e.charCodeAt(c)] << 10 | fs[e.charCodeAt(c + 1)] << 4 | fs[e.charCodeAt(c + 2)] >> 2, a[o++] = t >> 8 & 255, a[o++] = t & 255), a;
}
function cs(e) {
	return ds[e >> 18 & 63] + ds[e >> 12 & 63] + ds[e >> 6 & 63] + ds[e & 63];
}
function ls(e, t, n) {
	for (var r, i = [], a = t; a < n; a += 3) r = (e[a] << 16 & 0xff0000) + (e[a + 1] << 8 & 65280) + (e[a + 2] & 255), i.push(cs(r));
	return i.join("");
}
function us(e) {
	for (var t, n = e.length, r = n % 3, i = [], a = 16383, o = 0, s = n - r; o < s; o += a) i.push(ls(e, o, o + a > s ? s : o + a));
	return r === 1 ? (t = e[n - 1], i.push(ds[t >> 2] + ds[t << 4 & 63] + "==")) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], i.push(ds[t >> 10] + ds[t >> 4 & 63] + ds[t << 2 & 63] + "=")), i.join("");
}
var ds, fs, ps, ms, hs, gs, _s = G((() => {
	for (ds = [], fs = [], ps = Uint8Array, ms = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", hs = 0, gs = ms.length; hs < gs; ++hs) ds[hs] = ms[hs], fs[ms.charCodeAt(hs)] = hs;
	fs[45] = 62, fs[95] = 63;
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/common/index.js
function vs(e) {
	if (e === void 0) return {};
	if (!bs(e)) throw Error(`The arguments to a Convex function must be an object. Received: ${e}`);
	return e;
}
function ys(e) {
	if (e === void 0) throw Error("Client created with undefined deployment address. If you used an environment variable, check that it's set.");
	if (typeof e != "string") throw Error(`Invalid deployment address: found ${e}".`);
	if (!(e.startsWith("http:") || e.startsWith("https:"))) throw Error(`Invalid deployment address: Must start with "https://" or "http://". Found "${e}".`);
	try {
		new URL(e);
	} catch {
		throw Error(`Invalid deployment address: "${e}" is not a valid URL. If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`);
	}
	if (e.endsWith(".convex.site")) throw Error(`Invalid deployment address: "${e}" ends with .convex.site, which is used for HTTP Actions. Convex deployment URLs typically end with .convex.cloud? If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`);
}
function bs(e) {
	let t = typeof e == "object", n = Object.getPrototypeOf(e), r = n === null || n === Object.prototype || n?.constructor?.name === "Object";
	return t && r;
}
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/values/value.js
function xs(e) {
	return Number.isNaN(e) || !Number.isFinite(e) || Object.is(e, -0);
}
function Ss(e) {
	e < Is && (e -= Ps + Ps);
	let t = e.toString(16);
	t.length % 2 == 1 && (t = "0" + t);
	let n = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(8)), r = 0;
	for (let i of t.match(/.{2}/g).reverse()) n.set([parseInt(i, 16)], r++), e >>= Ls;
	return us(n);
}
function Cs(e) {
	let t = ss(e);
	if (t.byteLength !== 8) throw Error(`Received ${t.byteLength} bytes, expected 8 for $integer`);
	let n = Is, r = Is;
	for (let e of t) n += BigInt(e) * Rs ** r, r++;
	return n > Fs && (n += Ps + Ps), n;
}
function ws(e) {
	if (e < Ps || Fs < e) throw Error(`BigInt ${e} does not fit into a 64-bit signed integer.`);
	let t = /* @__PURE__ */ new ArrayBuffer(8);
	return new DataView(t).setBigInt64(0, e, !0), us(new Uint8Array(t));
}
function Ts(e) {
	let t = ss(e);
	if (t.byteLength !== 8) throw Error(`Received ${t.byteLength} bytes, expected 8 for $integer`);
	return new DataView(t.buffer).getBigInt64(0, !0);
}
function Es(e) {
	if (e.length > Ws) throw Error(`Field name ${e} exceeds maximum field name length ${Ws}.`);
	if (e.startsWith("$")) throw Error(`Field name ${e} starts with a '$', which is reserved.`);
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127) throw Error(`Field name ${e} has invalid character '${e[t]}': Field names can only contain non-control ASCII characters`);
	}
}
function Ds(e) {
	if (e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string") return e;
	if (Array.isArray(e)) return e.map((e) => Ds(e));
	if (typeof e != "object") throw Error(`Unexpected type of ${e}`);
	let t = Object.entries(e);
	if (t.length === 1) {
		let n = t[0][0];
		if (n === "$bytes") {
			if (typeof e.$bytes != "string") throw Error(`Malformed $bytes field on ${e}`);
			return ss(e.$bytes).buffer;
		}
		if (n === "$integer") {
			if (typeof e.$integer != "string") throw Error(`Malformed $integer field on ${e}`);
			return Us(e.$integer);
		}
		if (n === "$float") {
			if (typeof e.$float != "string") throw Error(`Malformed $float field on ${e}`);
			let t = ss(e.$float);
			if (t.byteLength !== 8) throw Error(`Received ${t.byteLength} bytes, expected 8 for $float`);
			let n = new DataView(t.buffer).getFloat64(0, Ns);
			if (!xs(n)) throw Error(`Float ${n} should be encoded as a number`);
			return n;
		}
		if (n === "$commitTs") {
			if (e.$commitTs !== null) throw Error(`Malformed $commitTs field on ${e}`);
			return Vs;
		}
		if (n === "$set") throw Error("Received a Set which is no longer supported as a Convex type.");
		if (n === "$map") throw Error("Received a Map which is no longer supported as a Convex type.");
	}
	let n = {};
	for (let [t, r] of Object.entries(e)) Es(t), n[t] = Ds(r);
	return n;
}
function Os(e) {
	let t = JSON.stringify(e, (e, t) => t === void 0 ? "undefined" : typeof t == "function" ? "[Function]" : typeof t == "symbol" ? String(t) : typeof t == "bigint" ? `${t.toString()}n` : t);
	if (t.length > Gs) {
		let e = 16370, n = t.codePointAt(e - 1);
		return n !== void 0 && n > 65535 && --e, t.substring(0, e) + "[...truncated]";
	}
	return t;
}
function ks(e, t, n, r) {
	if (e === void 0) {
		let e = n && ` (present at path ${n} in original object ${Os(t)})`;
		throw Error(`undefined is not a valid Convex value${e}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`);
	}
	if (e === null) return e;
	if (typeof e == "bigint") {
		if (e < Ps || Fs < e) throw Error(`BigInt ${e} does not fit into a 64-bit signed integer.`);
		return { $integer: Hs(e) };
	}
	if (typeof e == "number") {
		if (xs(e)) {
			let t = /* @__PURE__ */ new ArrayBuffer(8);
			return new DataView(t).setFloat64(0, e, Ns), { $float: us(new Uint8Array(t)) };
		}
		return e;
	}
	if (typeof e == "boolean" || typeof e == "string") return e;
	if (e instanceof ArrayBuffer) return { $bytes: us(new Uint8Array(e)) };
	if (e instanceof Bs) return { $commitTs: null };
	if (Array.isArray(e)) return e.map((e, r) => ks(e, t, n + `[${r}]`, !1));
	if (e instanceof Set) throw Error(As(n, "Set", [...e], t));
	if (e instanceof Map) throw Error(As(n, "Map", [...e], t));
	if (!bs(e)) {
		let r = e?.constructor?.name, i = r ? `${r} ` : "";
		throw Error(As(n, i, e, t));
	}
	let i = {}, a = Object.entries(e);
	a.sort(([e, t], [n, r]) => e === n ? 0 : e < n ? -1 : 1);
	for (let [e, o] of a) o === void 0 ? r && (Es(e), i[e] = js(o, t, n + `.${e}`)) : (Es(e), i[e] = ks(o, t, n + `.${e}`, !1));
	return i;
}
function As(e, t, n, r) {
	return e ? `${t}${Os(n)} is not a supported Convex type (present at path ${e} in original object ${Os(r)}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.` : `${t}${Os(n)} is not a supported Convex type.`;
}
function js(e, t, n) {
	if (e === void 0) return { $undefined: null };
	if (t === void 0) throw Error(`Programming error. Current value is ${Os(e)} but original value is undefined`);
	return ks(e, t, n, !1);
}
function Ms(e) {
	return ks(e, e, "", !1);
}
var Ns, Ps, Fs, Is, Ls, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks = G((() => {
	_s(), Ns = !0, Ps = BigInt("-9223372036854775808"), Fs = BigInt("9223372036854775807"), Is = BigInt("0"), Ls = BigInt("8"), Rs = BigInt("256"), zs = "This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.", Bs = class {
		[Symbol.toPrimitive](e) {
			if (e === "string") return this.toString();
			throw Error(zs);
		}
		valueOf() {
			throw Error(zs);
		}
		toJSON() {
			throw Error(zs);
		}
		toString() {
			return "[unresolved commit timestamp]";
		}
	}, Vs = new Bs(), Hs = DataView.prototype.setBigInt64 ? ws : Ss, Us = DataView.prototype.getBigInt64 ? Ts : Cs, Ws = 1024, Gs = 16384;
})), qs, Js, Ys, Xs, Zs, Qs, $s, ec = G((() => {
	Ks(), qs = Object.defineProperty, Js = (e, t, n) => t in e ? qs(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Ys = (e, t, n) => Js(e, typeof t == "symbol" ? t : t + "", n), Qs = Symbol.for("ConvexError"), $s = class extends (Zs = Error, Xs = Qs, Zs) {
		constructor(e) {
			super(typeof e == "string" ? e : Os(e)), Ys(this, "name", "ConvexError"), Ys(this, "data"), Ys(this, Xs, !0), this.data = e;
		}
	};
})), tc = G((() => {
	Ks(), _s(), ec();
})), nc, rc = G((() => {
	nc = "1.52.0";
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/logging.js
function ic(e) {
	switch (e) {
		case "query": return "Q";
		case "mutation": return "M";
		case "action": return "A";
		case "any": return "?";
	}
}
function ac(e) {
	let t = new hc(e);
	return t.addLogLineListener((e, ...t) => {
		switch (e) {
			case "debug":
				console.debug(...t);
				break;
			case "info":
				console.log(...t);
				break;
			case "warn":
				console.warn(...t);
				break;
			case "error":
				console.error(...t);
				break;
			default: console.log(...t);
		}
	}), t;
}
function oc(e) {
	return new hc(e);
}
function sc(e, t, n, r, i) {
	let a = ic(n);
	if (typeof i == "object" && (i = `ConvexError ${JSON.stringify(i.errorData, null, 2)}`), t === "info") {
		let t = i.match(/^\[.*?\] /);
		if (t === null) {
			e.error(`[CONVEX ${a}(${r})] Could not parse console.log`);
			return;
		}
		let n = i.slice(1, t[0].length - 2), o = i.slice(t[0].length);
		e.log(`%c[CONVEX ${a}(${r})] [${n}]`, mc, o);
	} else e.error(`[CONVEX ${a}(${r})] ${i}`);
}
function cc(e, t) {
	let n = `[CONVEX FATAL ERROR] ${t}`;
	return e.error(n), Error(n);
}
function lc(e, t, n) {
	return `[CONVEX ${ic(e)}(${t})] ${n.errorMessage}
  Called by client`;
}
function uc(e, t) {
	return t.data = e.errorData, t;
}
var dc, fc, pc, mc, hc, gc = G((() => {
	dc = Object.defineProperty, fc = (e, t, n) => t in e ? dc(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, pc = (e, t, n) => fc(e, typeof t == "symbol" ? t : t + "", n), mc = "color:rgb(0, 145, 255)", hc = class {
		constructor(e) {
			pc(this, "_onLogLineFuncs"), pc(this, "_verbose"), this._onLogLineFuncs = {}, this._verbose = e.verbose;
		}
		addLogLineListener(e) {
			let t = Math.random().toString(36).substring(2, 15);
			for (let e = 0; e < 10 && this._onLogLineFuncs[t] !== void 0; e++) t = Math.random().toString(36).substring(2, 15);
			return this._onLogLineFuncs[t] = e, () => {
				delete this._onLogLineFuncs[t];
			};
		}
		logVerbose(...e) {
			if (this._verbose) for (let t of Object.values(this._onLogLineFuncs)) t("debug", `${(/* @__PURE__ */ new Date()).toISOString()}`, ...e);
		}
		log(...e) {
			for (let t of Object.values(this._onLogLineFuncs)) t("info", ...e);
		}
		warn(...e) {
			for (let t of Object.values(this._onLogLineFuncs)) t("warn", ...e);
		}
		error(...e) {
			for (let t of Object.values(this._onLogLineFuncs)) t("error", ...e);
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/udf_path_utils.js
function _c(e) {
	let t = e.split(":"), n, r;
	return t.length === 1 ? (n = t[0], r = "default") : (n = t.slice(0, t.length - 1).join(":"), r = t[t.length - 1]), n.endsWith(".js") && (n = n.slice(0, -3)), `${n}:${r}`;
}
function vc(e, t) {
	return JSON.stringify({
		udfPath: _c(e),
		args: Ms(t)
	});
}
function yc(e, t, n) {
	let { initialNumItems: r, id: i } = n;
	return JSON.stringify({
		type: "paginated",
		udfPath: _c(e),
		args: Ms(t),
		options: Ms({
			initialNumItems: r,
			id: i
		})
	});
}
var bc = G((() => {
	tc();
})), xc, Sc, Cc, wc, Tc = G((() => {
	tc(), bc(), xc = Object.defineProperty, Sc = (e, t, n) => t in e ? xc(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Cc = (e, t, n) => Sc(e, typeof t == "symbol" ? t : t + "", n), wc = class {
		constructor() {
			Cc(this, "nextQueryId"), Cc(this, "querySetVersion"), Cc(this, "querySet"), Cc(this, "queryIdToToken"), Cc(this, "identityVersion"), Cc(this, "auth"), Cc(this, "outstandingQueriesOlderThanRestart"), Cc(this, "outstandingAuthOlderThanRestart"), Cc(this, "paused"), Cc(this, "pendingQuerySetModifications"), this.nextQueryId = 0, this.querySetVersion = 0, this.identityVersion = 0, this.querySet = /* @__PURE__ */ new Map(), this.queryIdToToken = /* @__PURE__ */ new Map(), this.outstandingQueriesOlderThanRestart = /* @__PURE__ */ new Set(), this.outstandingAuthOlderThanRestart = !1, this.paused = !1, this.pendingQuerySetModifications = /* @__PURE__ */ new Map();
		}
		hasSyncedPastLastReconnect() {
			return this.outstandingQueriesOlderThanRestart.size === 0 && !this.outstandingAuthOlderThanRestart;
		}
		markAuthCompletion() {
			this.outstandingAuthOlderThanRestart = !1;
		}
		subscribe(e, t, n, r) {
			let i = _c(e), a = vc(i, t), o = this.querySet.get(a);
			if (o !== void 0) return o.numSubscribers += 1, {
				queryToken: a,
				modification: null,
				unsubscribe: () => this.removeSubscriber(a)
			};
			{
				let e = this.nextQueryId++, o = {
					id: e,
					canonicalizedUdfPath: i,
					args: t,
					numSubscribers: 1,
					journal: n,
					componentPath: r
				};
				this.querySet.set(a, o), this.queryIdToToken.set(e, a);
				let s = this.querySetVersion, c = this.querySetVersion + 1, l = {
					type: "Add",
					queryId: e,
					udfPath: i,
					args: [Ms(t)],
					journal: n,
					componentPath: r
				};
				return this.paused ? this.pendingQuerySetModifications.set(e, l) : this.querySetVersion = c, {
					queryToken: a,
					modification: {
						type: "ModifyQuerySet",
						baseVersion: s,
						newVersion: c,
						modifications: [l]
					},
					unsubscribe: () => this.removeSubscriber(a)
				};
			}
		}
		transition(e) {
			for (let t of e.modifications) switch (t.type) {
				case "QueryUpdated":
				case "QueryFailed": {
					this.outstandingQueriesOlderThanRestart.delete(t.queryId);
					let e = t.journal;
					if (e !== void 0) {
						let n = this.queryIdToToken.get(t.queryId);
						n !== void 0 && (this.querySet.get(n).journal = e);
					}
					break;
				}
				case "QueryRemoved":
					this.outstandingQueriesOlderThanRestart.delete(t.queryId);
					break;
				default: throw Error(`Invalid modification ${t.type}`);
			}
		}
		queryId(e, t) {
			let n = vc(_c(e), t), r = this.querySet.get(n);
			return r === void 0 ? null : r.id;
		}
		isCurrentOrNewerAuthVersion(e) {
			return e >= this.identityVersion;
		}
		getAuth() {
			return this.auth;
		}
		setAuth(e) {
			this.auth = {
				tokenType: "User",
				value: e
			};
			let t = this.identityVersion;
			return this.paused || (this.identityVersion = t + 1), {
				type: "Authenticate",
				baseVersion: t,
				...this.auth
			};
		}
		setAdminAuth(e, t) {
			let n = {
				tokenType: "Admin",
				value: e,
				impersonating: t
			};
			this.auth = n;
			let r = this.identityVersion;
			return this.paused || (this.identityVersion = r + 1), {
				type: "Authenticate",
				baseVersion: r,
				...n
			};
		}
		clearAuth() {
			this.auth = void 0, this.markAuthCompletion();
			let e = this.identityVersion;
			return this.paused || (this.identityVersion = e + 1), {
				type: "Authenticate",
				tokenType: "None",
				baseVersion: e
			};
		}
		hasAuth() {
			return !!this.auth;
		}
		isNewAuth(e) {
			return this.auth?.value !== e;
		}
		queryPath(e) {
			let t = this.queryIdToToken.get(e);
			return t ? this.querySet.get(t).canonicalizedUdfPath : null;
		}
		queryArgs(e) {
			let t = this.queryIdToToken.get(e);
			return t ? this.querySet.get(t).args : null;
		}
		queryToken(e) {
			return this.queryIdToToken.get(e) ?? null;
		}
		queryJournal(e) {
			return this.querySet.get(e)?.journal;
		}
		restart() {
			this.unpause(), this.outstandingQueriesOlderThanRestart.clear();
			let e = [];
			for (let t of this.querySet.values()) {
				let n = {
					type: "Add",
					queryId: t.id,
					udfPath: t.canonicalizedUdfPath,
					args: [Ms(t.args)],
					journal: t.journal,
					componentPath: t.componentPath
				};
				e.push(n), this.outstandingQueriesOlderThanRestart.add(t.id);
			}
			this.querySetVersion = 1;
			let t = {
				type: "ModifyQuerySet",
				baseVersion: 0,
				newVersion: 1,
				modifications: e
			};
			if (!this.auth) return this.identityVersion = 0, [t, void 0];
			this.outstandingAuthOlderThanRestart = !0;
			let n = {
				type: "Authenticate",
				baseVersion: 0,
				...this.auth
			};
			return this.identityVersion = 1, [t, n];
		}
		pause() {
			this.paused = !0;
		}
		resume() {
			let e = this.pendingQuerySetModifications.size > 0 ? {
				type: "ModifyQuerySet",
				baseVersion: this.querySetVersion,
				newVersion: ++this.querySetVersion,
				modifications: Array.from(this.pendingQuerySetModifications.values())
			} : void 0, t = this.auth === void 0 ? void 0 : {
				type: "Authenticate",
				baseVersion: this.identityVersion++,
				...this.auth
			};
			return this.unpause(), [e, t];
		}
		unpause() {
			this.paused = !1, this.pendingQuerySetModifications.clear();
		}
		removeSubscriber(e) {
			let t = this.querySet.get(e);
			if (t.numSubscribers > 1) return --t.numSubscribers, null;
			{
				this.querySet.delete(e), this.queryIdToToken.delete(t.id), this.outstandingQueriesOlderThanRestart.delete(t.id);
				let n = this.querySetVersion, r = this.querySetVersion + 1, i = {
					type: "Remove",
					queryId: t.id
				};
				return this.paused ? this.pendingQuerySetModifications.has(t.id) ? this.pendingQuerySetModifications.delete(t.id) : this.pendingQuerySetModifications.set(t.id, i) : this.querySetVersion = r, {
					type: "ModifyQuerySet",
					baseVersion: n,
					newVersion: r,
					modifications: [i]
				};
			}
		}
	};
})), Ec, Dc, Oc, kc, Ac = G((() => {
	tc(), gc(), Ec = Object.defineProperty, Dc = (e, t, n) => t in e ? Ec(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Oc = (e, t, n) => Dc(e, typeof t == "symbol" ? t : t + "", n), kc = class {
		constructor(e, t) {
			this.logger = e, this.markConnectionStateDirty = t, Oc(this, "inflightRequests"), Oc(this, "requestsOlderThanRestart"), Oc(this, "inflightMutationsCount", 0), Oc(this, "inflightActionsCount", 0), this.inflightRequests = /* @__PURE__ */ new Map(), this.requestsOlderThanRestart = /* @__PURE__ */ new Set();
		}
		request(e, t) {
			let n = new Promise((n) => {
				let r = t ? "Requested" : "NotSent";
				this.inflightRequests.set(e.requestId, {
					message: e,
					status: {
						status: r,
						requestedAt: /* @__PURE__ */ new Date(),
						onResult: n
					}
				}), e.type === "Mutation" ? this.inflightMutationsCount++ : e.type === "Action" && this.inflightActionsCount++;
			});
			return this.markConnectionStateDirty(), n;
		}
		onResponse(e) {
			let t = this.inflightRequests.get(e.requestId);
			if (t === void 0 || t.status.status === "Completed") return null;
			let n = t.message.type === "Mutation" ? "mutation" : "action", r = t.message.udfPath;
			for (let t of e.logLines) sc(this.logger, "info", n, r, t);
			let i = t.status, a, o;
			if (e.success) a = {
				success: !0,
				logLines: e.logLines,
				value: Ds(e.result)
			}, o = () => i.onResult(a);
			else {
				let t = e.result, { errorData: s } = e;
				sc(this.logger, "error", n, r, t), a = {
					success: !1,
					errorMessage: t,
					errorData: s === void 0 ? void 0 : Ds(s),
					logLines: e.logLines
				}, o = () => i.onResult(a);
			}
			return e.type === "ActionResponse" || !e.success ? (o(), this.inflightRequests.delete(e.requestId), this.requestsOlderThanRestart.delete(e.requestId), t.message.type === "Action" ? this.inflightActionsCount-- : t.message.type === "Mutation" && this.inflightMutationsCount--, this.markConnectionStateDirty(), {
				requestId: e.requestId,
				result: a
			}) : (t.status = {
				status: "Completed",
				result: a,
				ts: e.ts,
				onResolve: o
			}, null);
		}
		removeCompleted(e) {
			let t = /* @__PURE__ */ new Map();
			for (let [n, r] of this.inflightRequests.entries()) {
				let i = r.status;
				i.status === "Completed" && i.ts.lessThanOrEqual(e) && (i.onResolve(), t.set(n, i.result), r.message.type === "Mutation" ? this.inflightMutationsCount-- : r.message.type === "Action" && this.inflightActionsCount--, this.inflightRequests.delete(n), this.requestsOlderThanRestart.delete(n));
			}
			return t.size > 0 && this.markConnectionStateDirty(), t;
		}
		restart() {
			this.requestsOlderThanRestart = new Set(this.inflightRequests.keys());
			let e = [];
			for (let [t, n] of this.inflightRequests) if (n.status.status === "NotSent") n.status.status = "Requested", e.push(n.message);
			else if (n.message.type === "Mutation") e.push(n.message);
			else if (n.message.type === "Action") {
				if (this.inflightRequests.delete(t), this.requestsOlderThanRestart.delete(t), this.inflightActionsCount--, n.status.status === "Completed") throw Error("Action should never be in 'Completed' state");
				n.status.onResult({
					success: !1,
					errorMessage: "Connection lost while action was in flight",
					logLines: []
				});
			}
			return this.markConnectionStateDirty(), e;
		}
		resume() {
			let e = [];
			for (let [, t] of this.inflightRequests) if (t.status.status === "NotSent") {
				t.status.status = "Requested", e.push(t.message);
				continue;
			}
			return e;
		}
		hasIncompleteRequests() {
			for (let e of this.inflightRequests.values()) if (e.status.status === "Requested") return !0;
			return !1;
		}
		hasInflightRequests() {
			return this.inflightRequests.size > 0;
		}
		hasSyncedPastLastReconnect() {
			return this.requestsOlderThanRestart.size === 0;
		}
		timeOfOldestInflightRequest() {
			if (this.inflightRequests.size === 0) return null;
			let e = Date.now();
			for (let t of this.inflightRequests.values()) t.status.status !== "Completed" && t.status.requestedAt.getTime() < e && (e = t.status.requestedAt.getTime());
			return new Date(e);
		}
		inflightMutations() {
			return this.inflightMutationsCount;
		}
		inflightActions() {
			return this.inflightActionsCount;
		}
	};
})), jc, Mc = G((() => {
	jc = Symbol.for("functionName");
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/server/components/paths.js
function Nc(e) {
	return e[Ic] ?? null;
}
function Pc(e) {
	return e.startsWith("function://");
}
function Fc(e) {
	let t;
	if (typeof e == "string") t = Pc(e) ? { functionHandle: e } : { name: e };
	else if (e[jc]) t = { name: e[jc] };
	else {
		let n = Nc(e);
		if (!n) throw Error(`${e} is not a functionReference`);
		t = { reference: n };
	}
	return t;
}
var Ic, Lc = G((() => {
	Mc(), Ic = Symbol.for("toReferencePath");
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/server/api.js
function Rc(e) {
	let t = Fc(e);
	if (t.name === void 0) throw t.functionHandle === void 0 ? t.reference === void 0 ? Error(`Expected function reference like "api.file.func" or "internal.file.func", but received ${JSON.stringify(t)}`) : Error(`Expected function reference in the current component like "api.file.func" or "internal.file.func", but received reference ${t.reference}`) : Error(`Expected function reference like "api.file.func" or "internal.file.func", but received function handle ${t.functionHandle}`);
	if (typeof e == "string") return e;
	let n = e[jc];
	if (!n) throw Error(`${e} is not a functionReference`);
	return n;
}
function zc(e) {
	return { [jc]: e };
}
function Bc(e = []) {
	return new Proxy({}, { get(t, n) {
		if (typeof n == "string") return Bc([...e, n]);
		if (n === jc) {
			if (e.length < 2) {
				let t = ["api", ...e].join(".");
				throw Error(`API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${t}\``);
			}
			let t = e.slice(0, -1).join("/"), n = e[e.length - 1];
			return n === "default" ? t : t + ":" + n;
		}
		if (n === Symbol.toStringTag) return "FunctionReference";
	} });
}
var Vc = G((() => {
	Mc(), Lc(), Bc();
})), Hc, Uc, Wc, Gc, Kc, qc = G((() => {
	Vc(), gc(), bc(), ec(), Hc = Object.defineProperty, Uc = (e, t, n) => t in e ? Hc(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Wc = (e, t, n) => Uc(e, typeof t == "symbol" ? t : t + "", n), Gc = class e {
		constructor(e) {
			Wc(this, "queryResults"), Wc(this, "modifiedQueries"), this.queryResults = e, this.modifiedQueries = [];
		}
		getQuery(t, ...n) {
			let r = vs(n[0]), i = Rc(t), a = this.queryResults.get(vc(i, r));
			if (a !== void 0) return e.queryValue(a.result);
		}
		getAllQueries(t) {
			let n = [], r = Rc(t);
			for (let t of this.queryResults.values()) t.udfPath === _c(r) && n.push({
				args: t.args,
				value: e.queryValue(t.result)
			});
			return n;
		}
		setQuery(e, t, n) {
			let r = vs(t), i = Rc(e), a = vc(i, r), o;
			o = n === void 0 ? void 0 : {
				success: !0,
				value: n,
				logLines: []
			};
			let s = {
				udfPath: i,
				args: r,
				result: o
			};
			this.queryResults.set(a, s), this.modifiedQueries.push(a);
		}
		static queryValue(e) {
			if (e !== void 0 && e.success) return e.value;
		}
	}, Kc = class {
		constructor() {
			Wc(this, "queryResults"), Wc(this, "optimisticUpdates"), this.queryResults = /* @__PURE__ */ new Map(), this.optimisticUpdates = [];
		}
		ingestQueryResultsFromServer(e, t) {
			this.optimisticUpdates = this.optimisticUpdates.filter((e) => !t.has(e.mutationId));
			let n = this.queryResults;
			this.queryResults = new Map(e);
			let r = new Gc(this.queryResults);
			for (let e of this.optimisticUpdates) e.update(r);
			let i = [];
			for (let [e, t] of this.queryResults) {
				let r = n.get(e);
				(r === void 0 || r.result !== t.result) && i.push(e);
			}
			return i;
		}
		applyOptimisticUpdate(e, t) {
			this.optimisticUpdates.push({
				update: e,
				mutationId: t
			});
			let n = new Gc(this.queryResults);
			return e(n), n.modifiedQueries;
		}
		rawQueryResult(e) {
			let t = this.queryResults.get(e);
			if (t !== void 0) return t.result;
		}
		queryResult(e) {
			let t = this.queryResults.get(e);
			if (t === void 0) return;
			let n = t.result;
			if (n !== void 0) {
				if (n.success) return n.value;
				throw n.errorData === void 0 ? Error(lc("query", t.udfPath, n)) : uc(n, new $s(lc("query", t.udfPath, n)));
			}
		}
		hasQueryResult(e) {
			return this.queryResults.get(e) !== void 0;
		}
		queryLogs(e) {
			return this.queryResults.get(e)?.result?.logLines;
		}
	};
})), Jc, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl = G((() => {
	Jc = Object.defineProperty, Yc = (e, t, n) => t in e ? Jc(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Xc = (e, t, n) => Yc(e, typeof t == "symbol" ? t : t + "", n), Zc = class e {
		constructor(e, t) {
			Xc(this, "low"), Xc(this, "high"), Xc(this, "__isUnsignedLong__"), this.low = e | 0, this.high = t | 0, this.__isUnsignedLong__ = !0;
		}
		static isLong(e) {
			return (e && e.__isUnsignedLong__) === !0;
		}
		static fromBytesLE(t) {
			return new e(t[0] | t[1] << 8 | t[2] << 16 | t[3] << 24, t[4] | t[5] << 8 | t[6] << 16 | t[7] << 24);
		}
		toBytesLE() {
			let e = this.high, t = this.low;
			return [
				t & 255,
				t >>> 8 & 255,
				t >>> 16 & 255,
				t >>> 24,
				e & 255,
				e >>> 8 & 255,
				e >>> 16 & 255,
				e >>> 24
			];
		}
		static fromNumber(t) {
			return isNaN(t) || t < 0 ? Qc : t >= tl ? nl : new e(t % el | 0, t / el | 0);
		}
		toString() {
			return (BigInt(this.high) * BigInt(el) + BigInt(this.low)).toString();
		}
		equals(t) {
			return e.isLong(t) || (t = e.fromValue(t)), this.high >>> 31 == 1 && t.high >>> 31 == 1 ? !1 : this.high === t.high && this.low === t.low;
		}
		notEquals(e) {
			return !this.equals(e);
		}
		comp(t) {
			return e.isLong(t) || (t = e.fromValue(t)), this.equals(t) ? 0 : t.high >>> 0 > this.high >>> 0 || t.high === this.high && t.low >>> 0 > this.low >>> 0 ? -1 : 1;
		}
		lessThanOrEqual(e) {
			return this.comp(e) <= 0;
		}
		static fromValue(t) {
			return typeof t == "number" ? e.fromNumber(t) : new e(t.low, t.high);
		}
	}, Qc = new Zc(0, 0), $c = 65536, el = $c * $c, tl = el * el, nl = new Zc(-1, -1);
})), il, al, ol, sl, cl = G((() => {
	tc(), rl(), gc(), il = Object.defineProperty, al = (e, t, n) => t in e ? il(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, ol = (e, t, n) => al(e, typeof t == "symbol" ? t : t + "", n), sl = class {
		constructor(e, t) {
			ol(this, "version"), ol(this, "remoteQuerySet"), ol(this, "queryPath"), ol(this, "logger"), this.version = {
				querySet: 0,
				ts: Zc.fromNumber(0),
				identity: 0
			}, this.remoteQuerySet = /* @__PURE__ */ new Map(), this.queryPath = e, this.logger = t;
		}
		transition(e) {
			let t = e.startVersion;
			if (this.version.querySet !== t.querySet || this.version.ts.notEquals(t.ts) || this.version.identity !== t.identity) throw Error(`Invalid start version: ${t.ts.toString()}:${t.querySet}:${t.identity}, transitioning from ${this.version.ts.toString()}:${this.version.querySet}:${this.version.identity}`);
			for (let t of e.modifications) switch (t.type) {
				case "QueryUpdated": {
					let e = this.queryPath(t.queryId);
					if (e) for (let n of t.logLines) sc(this.logger, "info", "query", e, n);
					let n = Ds(t.value ?? null);
					this.remoteQuerySet.set(t.queryId, {
						success: !0,
						value: n,
						logLines: t.logLines
					});
					break;
				}
				case "QueryFailed": {
					let e = this.queryPath(t.queryId);
					if (e) for (let n of t.logLines) sc(this.logger, "info", "query", e, n);
					let { errorData: n } = t;
					this.remoteQuerySet.set(t.queryId, {
						success: !1,
						errorMessage: t.errorMessage,
						errorData: n === void 0 ? void 0 : Ds(n),
						logLines: t.logLines
					});
					break;
				}
				case "QueryRemoved":
					this.remoteQuerySet.delete(t.queryId);
					break;
				default: throw Error(`Invalid modification ${t.type}`);
			}
			this.version = e.endVersion;
		}
		remoteQueryResults() {
			return this.remoteQuerySet;
		}
		timestamp() {
			return this.version.ts;
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/protocol.js
function ll(e) {
	let t = ss(e);
	return Zc.fromBytesLE(Array.from(t));
}
function ul(e) {
	return us(new Uint8Array(e.toBytesLE()));
}
function dl(e) {
	switch (e.type) {
		case "FatalError":
		case "AuthError":
		case "ActionResponse":
		case "TransitionChunk":
		case "Ping": return { ...e };
		case "MutationResponse": return e.success ? {
			...e,
			ts: ll(e.ts)
		} : { ...e };
		case "Transition": return {
			...e,
			startVersion: {
				...e.startVersion,
				ts: ll(e.startVersion.ts)
			},
			endVersion: {
				...e.endVersion,
				ts: ll(e.endVersion.ts)
			}
		};
	}
}
function fl(e) {
	switch (e.type) {
		case "Authenticate":
		case "ModifyQuerySet":
		case "Mutation":
		case "Action":
		case "Event": return { ...e };
		case "Connect": return e.maxObservedTimestamp === void 0 ? {
			...e,
			maxObservedTimestamp: void 0
		} : {
			...e,
			maxObservedTimestamp: ul(e.maxObservedTimestamp)
		};
	}
}
var pl = G((() => {
	tc(), rl();
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/web_socket_manager.js
function ml() {
	return wl === void 0 && (wl = Date.now()), typeof performance > "u" || !performance.now ? Date.now() : Math.round(wl + performance.now());
}
function hl() {
	return `t=${Math.round((ml() - wl) / 100) / 10}s`;
}
function gl(e) {
	if (e === void 0) return "Unknown";
	for (let t of Object.keys(Tl)) if (e.startsWith(t)) return t;
	return "Unknown";
}
var _l, vl, yl, bl, xl, Sl, Cl, wl, Tl, El, Dl = G((() => {
	pl(), _l = Object.defineProperty, vl = (e, t, n) => t in e ? _l(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, yl = (e, t, n) => vl(e, typeof t == "symbol" ? t : t + "", n), bl = 1e3, xl = 1001, Sl = 1005, Cl = 4040, Tl = {
		InternalServerError: { timeout: 1e3 },
		SubscriptionsWorkerFullError: { timeout: 3e3 },
		TooManyConcurrentRequests: { timeout: 3e3 },
		CommitterFullError: { timeout: 3e3 },
		AwsTooManyRequestsException: { timeout: 3e3 },
		ExecuteFullError: { timeout: 3e3 },
		SystemTimeoutError: { timeout: 3e3 },
		ExpiredInQueue: { timeout: 3e3 },
		VectorIndexesUnavailable: { timeout: 1e3 },
		SearchIndexesUnavailable: { timeout: 1e3 },
		TableSummariesUnavailable: { timeout: 1e3 },
		VectorIndexTooLarge: { timeout: 3e3 },
		TextIndexTooLarge: { timeout: 3e3 },
		TooManyWritesInTimePeriod: { timeout: 3e3 }
	}, El = class {
		constructor(e, t, n, r, i, a) {
			this.markConnectionStateDirty = i, this.debug = a, yl(this, "socket"), yl(this, "connectionCount"), yl(this, "_hasEverConnected", !1), yl(this, "lastCloseReason"), yl(this, "transitionChunkBuffer", null), yl(this, "defaultInitialBackoff"), yl(this, "maxBackoff"), yl(this, "retries"), yl(this, "serverInactivityThreshold"), yl(this, "reconnectDueToServerInactivityTimeout"), yl(this, "scheduledReconnect", null), yl(this, "networkOnlineHandler", null), yl(this, "pendingNetworkRecoveryInfo", null), yl(this, "uri"), yl(this, "onOpen"), yl(this, "onResume"), yl(this, "onMessage"), yl(this, "webSocketConstructor"), yl(this, "logger"), yl(this, "onServerDisconnectError"), this.webSocketConstructor = n, this.socket = { state: "disconnected" }, this.connectionCount = 0, this.lastCloseReason = "InitialConnect", this.defaultInitialBackoff = 1e3, this.maxBackoff = 16e3, this.retries = 0, this.serverInactivityThreshold = 6e4, this.reconnectDueToServerInactivityTimeout = null, this.uri = e, this.onOpen = t.onOpen, this.onResume = t.onResume, this.onMessage = t.onMessage, this.onServerDisconnectError = t.onServerDisconnectError, this.logger = r, this.setupNetworkListener(), this.connect();
		}
		setSocketState(e) {
			this.socket = e, this._logVerbose(`socket state changed: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}`), this.markConnectionStateDirty();
		}
		setupNetworkListener() {
			typeof window < "u" && typeof window.addEventListener == "function" && this.networkOnlineHandler === null && (this.networkOnlineHandler = () => {
				this._logVerbose("network online event detected"), this.tryReconnectImmediately();
			}, window.addEventListener("online", this.networkOnlineHandler), this._logVerbose("network online event listener registered"));
		}
		cleanupNetworkListener() {
			this.networkOnlineHandler && typeof window < "u" && typeof window.removeEventListener == "function" && (window.removeEventListener("online", this.networkOnlineHandler), this.networkOnlineHandler = null, this._logVerbose("network online event listener removed"));
		}
		assembleTransition(e) {
			if (e.partNumber < 0 || e.partNumber >= e.totalParts || e.totalParts === 0 || this.transitionChunkBuffer && (this.transitionChunkBuffer.totalParts !== e.totalParts || this.transitionChunkBuffer.transitionId !== e.transitionId)) throw this.transitionChunkBuffer = null, Error("Invalid TransitionChunk");
			if (this.transitionChunkBuffer === null && (this.transitionChunkBuffer = {
				chunks: [],
				totalParts: e.totalParts,
				transitionId: e.transitionId
			}), e.partNumber !== this.transitionChunkBuffer.chunks.length) {
				let t = this.transitionChunkBuffer.chunks.length;
				throw this.transitionChunkBuffer = null, Error(`TransitionChunk received out of order: expected part ${t}, got ${e.partNumber}`);
			}
			if (this.transitionChunkBuffer.chunks.push(e.chunk), this.transitionChunkBuffer.chunks.length === e.totalParts) {
				let e = this.transitionChunkBuffer.chunks.join("");
				this.transitionChunkBuffer = null;
				let t = dl(JSON.parse(e));
				if (t.type !== "Transition") throw Error(`Expected Transition, got ${t.type} after assembling chunks`);
				return t;
			}
			return null;
		}
		connect() {
			if (this.socket.state === "terminated") return;
			if (this.socket.state !== "disconnected" && this.socket.state !== "stopped") throw Error("Didn't start connection from disconnected state: " + this.socket.state);
			let e = new this.webSocketConstructor(this.uri);
			this._logVerbose("constructed WebSocket"), this.setSocketState({
				state: "connecting",
				ws: e,
				paused: "no"
			}), this.resetServerInactivityTimeout(), e.onopen = () => {
				if (this.logger.logVerbose("begin ws.onopen"), this.socket.state !== "connecting") throw Error("onopen called with socket not in connecting state");
				if (this.setSocketState({
					state: "ready",
					ws: e,
					paused: this.socket.paused === "yes" ? "uninitialized" : "no"
				}), this.resetServerInactivityTimeout(), this.socket.paused === "no" && (this._hasEverConnected = !0, this.onOpen({
					connectionCount: this.connectionCount,
					lastCloseReason: this.lastCloseReason,
					clientTs: ml()
				})), this.lastCloseReason !== "InitialConnect" && (this.lastCloseReason ? this.logger.log("WebSocket reconnected at", hl(), "after disconnect due to", this.lastCloseReason) : this.logger.log("WebSocket reconnected at", hl())), this.connectionCount += 1, this.lastCloseReason = null, this.pendingNetworkRecoveryInfo !== null) {
					let { timeSavedMs: e } = this.pendingNetworkRecoveryInfo;
					this.pendingNetworkRecoveryInfo = null, this.sendMessage({
						type: "Event",
						eventType: "NetworkRecoveryReconnect",
						event: { timeSavedMs: e }
					}), this.logger.log(`Network recovery reconnect saved ~${Math.round(e / 1e3)}s of waiting`);
				}
			}, e.onerror = (e) => {
				this.transitionChunkBuffer = null;
				let t = e.message;
				t && this.logger.log(`WebSocket error message: ${t}`);
			}, e.onmessage = (e) => {
				this.resetServerInactivityTimeout();
				let t = e.data.length, n = dl(JSON.parse(e.data));
				if (this._logVerbose(`received ws message with type ${n.type}`), n.type !== "Ping") {
					if (n.type === "TransitionChunk") {
						let e = this.assembleTransition(n);
						if (!e) return;
						n = e, this._logVerbose(`assembled full ws message of type ${n.type}`);
					}
					this.transitionChunkBuffer !== null && (this.transitionChunkBuffer = null, this.logger.log(`Received unexpected ${n.type} while buffering TransitionChunks`)), n.type === "Transition" && this.reportLargeTransition({
						messageLength: t,
						transition: n
					}), this.onMessage(n).hasSyncedPastLastReconnect && (this.retries = 0, this.markConnectionStateDirty());
				}
			}, e.onclose = (e) => {
				if (this._logVerbose("begin ws.onclose"), this.transitionChunkBuffer = null, this.lastCloseReason === null && (this.lastCloseReason = e.reason || `closed with code ${e.code}`), e.code !== bl && e.code !== xl && e.code !== Sl && e.code !== Cl) {
					let t = `WebSocket closed with code ${e.code}`;
					e.reason && (t += `: ${e.reason}`), this.logger.log(t), this.onServerDisconnectError && e.reason && this.onServerDisconnectError(t);
				}
				let t = gl(e.reason);
				this.scheduleReconnect(t);
			};
		}
		socketState() {
			return this.socket.state;
		}
		sendMessage(e) {
			let t = {
				type: e.type,
				...e.type === "Authenticate" && e.tokenType === "User" ? { value: `...${e.value.slice(-7)}` } : {}
			};
			if (this.socket.state === "ready" && this.socket.paused === "no") {
				let n = fl(e), r = JSON.stringify(n), i = !1;
				try {
					this.socket.ws.send(r), i = !0;
				} catch (e) {
					this.logger.log(`Failed to send message on WebSocket, reconnecting: ${e}`), this.closeAndReconnect("FailedToSendMessage");
				}
				return this._logVerbose(`${i ? "sent" : "failed to send"} message with type ${e.type}: ${JSON.stringify(t)}`), !0;
			}
			return this._logVerbose(`message not sent (socket state: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}): ${JSON.stringify(t)}`), !1;
		}
		resetServerInactivityTimeout() {
			this.socket.state !== "terminated" && (this.reconnectDueToServerInactivityTimeout !== null && (clearTimeout(this.reconnectDueToServerInactivityTimeout), this.reconnectDueToServerInactivityTimeout = null), this.reconnectDueToServerInactivityTimeout = setTimeout(() => {
				this.closeAndReconnect("InactiveServer");
			}, this.serverInactivityThreshold));
		}
		scheduleReconnect(e) {
			this.scheduledReconnect &&= (clearTimeout(this.scheduledReconnect.timeout), null), this.socket = { state: "disconnected" };
			let t = this.nextBackoff(e);
			this.markConnectionStateDirty(), this.logger.log(`Attempting reconnect in ${Math.round(t)}ms`);
			let n = ml(), r = setTimeout(() => {
				this.scheduledReconnect?.timeout === r && (this.scheduledReconnect = null, this.connect());
			}, t);
			this.scheduledReconnect = {
				timeout: r,
				scheduledAt: n,
				backoffMs: t
			};
		}
		closeAndReconnect(e) {
			switch (this._logVerbose(`begin closeAndReconnect with reason ${e}`), this.socket.state) {
				case "disconnected":
				case "terminated":
				case "stopped": return;
				case "connecting":
				case "ready":
					this.lastCloseReason = e, this.close(), this.scheduleReconnect("client");
					return;
				default: this.socket;
			}
		}
		close() {
			switch (this.transitionChunkBuffer = null, this.socket.state) {
				case "disconnected":
				case "terminated":
				case "stopped": return Promise.resolve();
				case "connecting": {
					let e = this.socket.ws;
					return e.onmessage = (e) => {
						this._logVerbose("Ignoring message received after close");
					}, new Promise((t) => {
						e.onclose = () => {
							this._logVerbose("Closed after connecting"), t();
						}, e.onopen = () => {
							this._logVerbose("Opened after connecting"), e.close();
						};
					});
				}
				case "ready": {
					this._logVerbose("ws.close called");
					let e = this.socket.ws;
					e.onmessage = (e) => {
						this._logVerbose("Ignoring message received after close");
					};
					let t = new Promise((t) => {
						e.onclose = () => {
							t();
						};
					});
					return e.close(), t;
				}
				default: return this.socket, Promise.resolve();
			}
		}
		terminate() {
			switch (this.reconnectDueToServerInactivityTimeout && clearTimeout(this.reconnectDueToServerInactivityTimeout), this.scheduledReconnect &&= (clearTimeout(this.scheduledReconnect.timeout), null), this.cleanupNetworkListener(), this.socket.state) {
				case "terminated":
				case "stopped":
				case "disconnected":
				case "connecting":
				case "ready": {
					let e = this.close();
					return this.setSocketState({ state: "terminated" }), e;
				}
				default: throw this.socket, Error(`Invalid websocket state: ${this.socket.state}`);
			}
		}
		stop() {
			switch (this.socket.state) {
				case "terminated": return Promise.resolve();
				case "connecting":
				case "stopped":
				case "disconnected":
				case "ready": {
					this.cleanupNetworkListener();
					let e = this.close();
					return this.socket = { state: "stopped" }, e;
				}
				default: return this.socket, Promise.resolve();
			}
		}
		tryRestart() {
			switch (this.socket.state) {
				case "stopped": break;
				case "terminated":
				case "connecting":
				case "ready":
				case "disconnected":
					this.logger.logVerbose("Restart called without stopping first");
					return;
				default: this.socket;
			}
			this.setupNetworkListener(), this.connect();
		}
		pause() {
			switch (this.socket.state) {
				case "disconnected":
				case "stopped":
				case "terminated": return;
				case "connecting":
				case "ready":
					this.socket = {
						...this.socket,
						paused: "yes"
					};
					return;
				default:
					this.socket;
					return;
			}
		}
		tryReconnectImmediately() {
			if (this._logVerbose("tryReconnectImmediately called"), this.socket.state !== "disconnected") {
				this._logVerbose(`tryReconnectImmediately called but socket state is ${this.socket.state}, no action taken`);
				return;
			}
			let e = null;
			if (this.scheduledReconnect) {
				let t = ml() - this.scheduledReconnect.scheduledAt;
				e = Math.max(0, this.scheduledReconnect.backoffMs - t), this._logVerbose(`would have waited ${Math.round(e)}ms more (backoff was ${Math.round(this.scheduledReconnect.backoffMs)}ms, elapsed ${Math.round(t)}ms)`), clearTimeout(this.scheduledReconnect.timeout), this.scheduledReconnect = null, this._logVerbose("canceled scheduled reconnect");
			}
			this.logger.log("Network recovery detected, reconnecting immediately"), this.pendingNetworkRecoveryInfo = e === null ? null : { timeSavedMs: e }, this.connect();
		}
		resume() {
			switch (this.socket.state) {
				case "connecting":
					this.socket = {
						...this.socket,
						paused: "no"
					};
					return;
				case "ready":
					this.socket.paused === "uninitialized" ? (this.socket = {
						...this.socket,
						paused: "no"
					}, this._hasEverConnected = !0, this.onOpen({
						connectionCount: this.connectionCount,
						lastCloseReason: this.lastCloseReason,
						clientTs: ml()
					})) : this.socket.paused === "yes" && (this.socket = {
						...this.socket,
						paused: "no"
					}, this.onResume());
					return;
				case "terminated":
				case "stopped":
				case "disconnected": return;
				default: this.socket;
			}
			this.connect();
		}
		connectionState() {
			return {
				isConnected: this.socket.state === "ready",
				hasEverConnected: this._hasEverConnected,
				connectionCount: this.connectionCount,
				connectionRetries: this.retries
			};
		}
		_logVerbose(e) {
			this.logger.logVerbose(e);
		}
		nextBackoff(e) {
			let t = (e === "client" ? 100 : e === "Unknown" ? this.defaultInitialBackoff : Tl[e].timeout) * 2 ** this.retries;
			this.retries += 1;
			let n = Math.min(t, this.maxBackoff);
			return n + n * (Math.random() - .5);
		}
		reportLargeTransition({ transition: e, messageLength: t }) {
			if (e.clientClockSkew === void 0 || e.serverTs === void 0) return;
			let n = ml() - e.clientClockSkew - e.serverTs / 1e6, r = `${Math.round(n)}ms`, i = `${Math.round(t / 1e4) / 100}MB`, a = t / (n / 1e3), o = `${Math.round(a / 1e4) / 100}MB per second`;
			this._logVerbose(`received ${i} transition in ${r} at ${o}`), t > 2e7 ? this.logger.log(`received query results totaling more that 20MB (${i}) which will take a long time to download on slower connections`) : n > 2e4 && this.logger.log(`received query results totaling ${i} which took more than 20s to arrive (${r})`), this.debug && this.sendMessage({
				type: "Event",
				eventType: "ClientReceivedTransition",
				event: {
					transitionTransitTime: n,
					messageLength: t
				}
			});
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/session.js
function Ol(e) {
	let t = kl(16, e);
	t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
}
function kl(e, t) {
	let n = new Uint8Array(e), r = globalThis.crypto;
	if (typeof r?.getRandomValues == "function") r.getRandomValues(n);
	else {
		Al || (Al = !0, t.warn("`crypto.getRandomValues` is not available, so Convex session IDs are generated with `Math.random()`. To improve security in React Native, run `npm install react-native-get-random-values` and add `import \"react-native-get-random-values\";` at the top of your entry file, before creating the Convex client."));
		for (let t = 0; t < e; t++) n[t] = Math.floor(Math.random() * 256);
	}
	return n;
}
var Al, jl = G((() => {
	Al = !1;
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/vendor/jwt-decode/index.js
function Ml(e) {
	return decodeURIComponent(atob(e).replace(/(.)/g, (e, t) => {
		let n = t.charCodeAt(0).toString(16).toUpperCase();
		return n.length < 2 && (n = "0" + n), "%" + n;
	}));
}
function Nl(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/");
	switch (t.length % 4) {
		case 0: break;
		case 2:
			t += "==";
			break;
		case 3:
			t += "=";
			break;
		default: throw Error("base64 string is not of the correct length");
	}
	try {
		return Ml(t);
	} catch {
		return atob(t);
	}
}
function Pl(e, t) {
	if (typeof e != "string") throw new Fl("Invalid token specified: must be a string");
	t ||= {};
	let n = t.header === !0 ? 0 : 1, r = e.split(".")[n];
	if (typeof r != "string") throw new Fl(`Invalid token specified: missing part #${n + 1}`);
	let i;
	try {
		i = Nl(r);
	} catch (e) {
		throw new Fl(`Invalid token specified: invalid base64 for part #${n + 1} (${e.message})`);
	}
	try {
		return JSON.parse(i);
	} catch (e) {
		throw new Fl(`Invalid token specified: invalid json for part #${n + 1} (${e.message})`);
	}
}
var Fl, Il = G((() => {
	Fl = class extends Error {}, Fl.prototype.name = "InvalidTokenError";
})), Ll, Rl, zl, Bl, Vl, Hl, Ul = G((() => {
	Il(), Ll = Object.defineProperty, Rl = (e, t, n) => t in e ? Ll(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, zl = (e, t, n) => Rl(e, typeof t == "symbol" ? t : t + "", n), Bl = 1728e6, Vl = 2, Hl = class {
		constructor(e, t, n) {
			zl(this, "authState", { state: "noAuth" }), zl(this, "configVersion", 0), zl(this, "syncState"), zl(this, "authenticate"), zl(this, "stopSocket"), zl(this, "tryRestartSocket"), zl(this, "pauseSocket"), zl(this, "resumeSocket"), zl(this, "clearAuth"), zl(this, "logger"), zl(this, "refreshTokenLeewaySeconds"), zl(this, "initialAuthTokenReuse"), zl(this, "lastRefreshChange"), zl(this, "tokenConfirmationAttempts", 0), this.syncState = e, this.authenticate = t.authenticate, this.stopSocket = t.stopSocket, this.tryRestartSocket = t.tryRestartSocket, this.pauseSocket = t.pauseSocket, this.resumeSocket = t.resumeSocket, this.clearAuth = t.clearAuth, this.logger = n.logger, this.refreshTokenLeewaySeconds = n.refreshTokenLeewaySeconds, this.initialAuthTokenReuse = n.initialAuthTokenReuse, this.lastRefreshChange = !1;
		}
		notifyRefreshChange(e) {
			this.authState.state !== "noAuth" && this.authState.state !== "initialRefetch" && this.authState.config.onRefreshChange && this.lastRefreshChange !== e && (this.lastRefreshChange = e, this.authState.config.onRefreshChange(e));
		}
		async setConfig(e, t, n) {
			this.resetAuthState(), this._logVerbose("pausing WS for auth token fetch"), this.pauseSocket();
			let r = await this.fetchTokenAndGuardAgainstRace(e, { forceRefreshToken: !1 });
			if (r.isFromOutdatedConfig) return;
			let i = {
				fetchToken: e,
				onAuthChange: t,
				onRefreshChange: n
			};
			r.value ? (this.setAuthState({
				state: "waitingForServerConfirmationOfCachedToken",
				config: i,
				hasRetried: !1
			}), this.authenticate(r.value)) : (this.setAuthState({
				state: "initialRefetch",
				config: i
			}), await this.refetchToken()), this._logVerbose("resuming WS after auth token fetch"), this.resumeSocket();
		}
		onTransition(e) {
			if (this.syncState.isCurrentOrNewerAuthVersion(e.endVersion.identity) && !(e.endVersion.identity <= e.startVersion.identity)) {
				if (this._logVerbose(`auth state is ${this.authState.state} when handling transition`), this.syncState.markAuthCompletion(), this.authState.state === "waitingForServerConfirmationOfCachedToken") {
					this._logVerbose("server confirmed auth token is valid");
					let t = this.syncState.getAuth()?.value;
					this.initialAuthTokenReuse && t ? this.scheduleTokenRefetch(t, e.clientClockSkew) : this.refetchToken(), this.authState.config.onAuthChange(!0);
				} else this.authState.state === "waitingForServerConfirmationOfFreshToken" && (this._logVerbose("server confirmed new auth token is valid"), this.notifyRefreshChange(!1), this.scheduleTokenRefetch(this.authState.token), this.tokenConfirmationAttempts = 0, this.authState.hadAuth || this.authState.config.onAuthChange(!0));
			}
		}
		onAuthError(e) {
			if (e.authUpdateAttempted === !1 && (this.authState.state === "waitingForServerConfirmationOfFreshToken" || this.authState.state === "waitingForServerConfirmationOfCachedToken")) {
				this._logVerbose("ignoring non-auth token expired error");
				return;
			}
			let { baseVersion: t } = e;
			this.syncState.isCurrentOrNewerAuthVersion(t + 1) ? this.tryToReauthenticate(e) : this._logVerbose("ignoring auth error for previous auth attempt");
		}
		async tryToReauthenticate(e) {
			if (this._logVerbose(`attempting to reauthenticate: ${e.error}`), this.authState.state === "noAuth" || this.authState.state === "waitingForServerConfirmationOfFreshToken" && this.tokenConfirmationAttempts >= Vl) {
				this.logger.error(`Failed to authenticate: "${e.error}", check your server auth config`), this.syncState.hasAuth() && this.syncState.clearAuth(), this.authState.state !== "noAuth" && this.setAndReportAuthFailed(this.authState.config.onAuthChange);
				return;
			}
			if (this.authState.state === "waitingForServerConfirmationOfFreshToken" && (this.tokenConfirmationAttempts++, this._logVerbose(`retrying reauthentication, ${Vl - this.tokenConfirmationAttempts} attempts remaining`)), this.notifyRefreshChange(!0), await this.stopSocket(), this.authState.state === "noAuth") return;
			let t = await this.fetchTokenAndGuardAgainstRace(this.authState.config.fetchToken, { forceRefreshToken: !0 });
			t.isFromOutdatedConfig || (t.value && this.syncState.isNewAuth(t.value) ? (this.authenticate(t.value), this.setAuthState({
				state: "waitingForServerConfirmationOfFreshToken",
				config: this.authState.config,
				token: t.value,
				hadAuth: this.authState.state === "notRefetching" || this.authState.state === "waitingForScheduledRefetch"
			})) : (this._logVerbose("reauthentication failed, could not fetch a new token"), this.syncState.hasAuth() && this.syncState.clearAuth(), this.setAndReportAuthFailed(this.authState.config.onAuthChange)), this.tryRestartSocket());
		}
		async refetchToken() {
			if (this.authState.state === "noAuth") return;
			this._logVerbose("refetching auth token");
			let e = await this.fetchTokenAndGuardAgainstRace(this.authState.config.fetchToken, { forceRefreshToken: !0 });
			e.isFromOutdatedConfig || (e.value ? this.syncState.isNewAuth(e.value) ? (this.setAuthState({
				state: "waitingForServerConfirmationOfFreshToken",
				hadAuth: this.syncState.hasAuth(),
				token: e.value,
				config: this.authState.config
			}), this.authenticate(e.value)) : this.setAuthState({
				state: "notRefetching",
				config: this.authState.config
			}) : (this._logVerbose("refetching token failed"), this.syncState.hasAuth() && this.clearAuth(), this.setAndReportAuthFailed(this.authState.config.onAuthChange)), this._logVerbose("restarting WS after auth token fetch (if currently stopped)"), this.tryRestartSocket());
		}
		scheduleTokenRefetch(e, t) {
			if (this.authState.state === "noAuth") return;
			let n = this.decodeToken(e);
			if (!n) {
				this.logger.error("Auth token is not a valid JWT, cannot refetch the token");
				return;
			}
			let { iat: r, exp: i } = n;
			if (!r || !i) {
				this.logger.error("Auth token does not have required fields, cannot refetch the token");
				return;
			}
			let a = i - r;
			if (a <= 2) {
				this.logger.error("Auth token does not live long enough, cannot refetch the token");
				return;
			}
			let o;
			t === void 0 ? o = a : (o = i - (Date.now() - t) / 1e3, o <= 0 && (o = 0));
			let s = Math.min(Bl, (o - this.refreshTokenLeewaySeconds) * 1e3);
			s <= 0 && (this.logger.warn(`Refetching auth token immediately, configured leeway ${this.refreshTokenLeewaySeconds}s is larger than the token's lifetime ${o}s`), s = 0);
			let c = setTimeout(() => {
				this._logVerbose("running scheduled token refetch"), this.refetchToken();
			}, s);
			this.setAuthState({
				state: "waitingForScheduledRefetch",
				refetchTokenTimeoutId: c,
				config: this.authState.config
			}), this._logVerbose(`scheduled preemptive auth token refetching in ${s}ms`);
		}
		async fetchTokenAndGuardAgainstRace(e, t) {
			let n = ++this.configVersion;
			this._logVerbose(`fetching token with config version ${n}`);
			let r = await e(t);
			return this.configVersion === n ? {
				isFromOutdatedConfig: !1,
				value: r
			} : (this._logVerbose(`stale config version, expected ${n}, got ${this.configVersion}`), { isFromOutdatedConfig: !0 });
		}
		stop() {
			this.resetAuthState(), this.configVersion++, this._logVerbose(`config version bumped to ${this.configVersion}`);
		}
		setAndReportAuthFailed(e) {
			e(!1), this.resetAuthState();
		}
		resetAuthState() {
			this.notifyRefreshChange(!1), this.setAuthState({ state: "noAuth" });
		}
		setAuthState(e) {
			let t = e.state === "waitingForServerConfirmationOfFreshToken" ? {
				hadAuth: e.hadAuth,
				state: e.state,
				token: `...${e.token.slice(-7)}`
			} : { state: e.state };
			switch (this._logVerbose(`setting auth state to ${JSON.stringify(t)}`), e.state) {
				case "waitingForScheduledRefetch":
				case "notRefetching":
				case "noAuth": this.tokenConfirmationAttempts = 0;
			}
			this.authState.state === "waitingForScheduledRefetch" && clearTimeout(this.authState.refetchTokenTimeoutId), this.authState = e;
		}
		decodeToken(e) {
			try {
				return Pl(e);
			} catch (e) {
				return this._logVerbose(`Error decoding token: ${e instanceof Error ? e.message : "Unknown error"}`), null;
			}
		}
		_logVerbose(e) {
			this.logger.logVerbose(`${e} [v${this.configVersion}]`);
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/metrics.js
function Wl(e, t) {
	let n = { sessionId: t };
	typeof performance < "u" && performance.mark && performance.mark(e, { detail: n });
}
function Gl(e) {
	let t = e.name.slice(6);
	return t = t.charAt(0).toLowerCase() + t.slice(1), {
		name: t,
		startTime: e.startTime
	};
}
function Kl(e) {
	if (typeof performance > "u" || !performance.getEntriesByName) return [];
	let t = [];
	for (let n of ql) {
		let r = performance.getEntriesByName(n).filter((e) => e.entryType === "mark").filter((t) => t.detail.sessionId === e);
		t.push(...r);
	}
	return t.map(Gl);
}
var ql, Jl = G((() => {
	ql = [
		"convexClientConstructed",
		"convexWebSocketOpen",
		"convexFirstMessageReceived"
	];
})), Yl, Xl, Zl, Ql, $l = G((() => {
	rc(), tc(), gc(), Tc(), Ac(), qc(), cl(), bc(), Dl(), jl(), Ul(), Jl(), ec(), Il(), Yl = Object.defineProperty, Xl = (e, t, n) => t in e ? Yl(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Zl = (e, t, n) => Xl(e, typeof t == "symbol" ? t : t + "", n), Ql = class {
		constructor(e, t, n) {
			if (Zl(this, "address"), Zl(this, "state"), Zl(this, "requestManager"), Zl(this, "webSocketManager"), Zl(this, "authenticationManager"), Zl(this, "remoteQuerySet"), Zl(this, "optimisticQueryResults"), Zl(this, "_transitionHandlerCounter", 0), Zl(this, "_nextRequestId"), Zl(this, "_onTransitionFns", /* @__PURE__ */ new Map()), Zl(this, "_sessionId"), Zl(this, "firstMessageReceived", !1), Zl(this, "debug"), Zl(this, "logger"), Zl(this, "maxObservedTimestamp"), Zl(this, "connectionStateSubscribers", /* @__PURE__ */ new Map()), Zl(this, "nextConnectionStateSubscriberId", 0), Zl(this, "_lastPublishedConnectionState"), Zl(this, "markConnectionStateDirty", () => {
				Promise.resolve().then(() => {
					let e = this.connectionState();
					if (JSON.stringify(e) !== JSON.stringify(this._lastPublishedConnectionState)) {
						this._lastPublishedConnectionState = e;
						for (let t of this.connectionStateSubscribers.values()) t(e);
					}
				});
			}), Zl(this, "mark", (e) => {
				this.debug && Wl(e, this.sessionId);
			}), typeof e == "object") throw Error("Passing a ClientConfig object is no longer supported. Pass the URL of the Convex deployment as a string directly.");
			n?.skipConvexDeploymentUrlCheck !== !0 && ys(e), n = { ...n };
			let r = n.authRefreshTokenLeewaySeconds ?? 10, i = n.webSocketConstructor;
			if (!i && typeof WebSocket > "u") throw Error("No WebSocket global variable defined! To use Convex in an environment without WebSocket try the HTTP client: https://docs.convex.dev/api/classes/browser.ConvexHttpClient");
			i ||= WebSocket, this.debug = n.reportDebugInfoToConvex ?? !1, this.address = e, this.logger = n.logger === !1 ? oc({ verbose: n.verbose ?? !1 }) : n.logger !== !0 && n.logger ? n.logger : ac({ verbose: n.verbose ?? !1 });
			let a = e.search("://");
			if (a === -1) throw Error("Provided address was not an absolute URL.");
			let o = e.substring(a + 3), s = e.substring(0, a), c;
			if (s === "http") c = "ws";
			else if (s === "https") c = "wss";
			else throw Error(`Unknown parent protocol ${s}`);
			let l = `${c}://${o}/api/${nc}/sync`;
			this.state = new wc(), this.remoteQuerySet = new sl((e) => this.state.queryPath(e), this.logger), this.requestManager = new kc(this.logger, this.markConnectionStateDirty);
			let u = () => {
				this.webSocketManager.pause(), this.state.pause();
			};
			this.authenticationManager = new Hl(this.state, {
				authenticate: (e) => {
					let t = this.state.setAuth(e);
					return this.webSocketManager.sendMessage(t), t.baseVersion;
				},
				stopSocket: () => this.webSocketManager.stop(),
				tryRestartSocket: () => this.webSocketManager.tryRestart(),
				pauseSocket: u,
				resumeSocket: () => this.webSocketManager.resume(),
				clearAuth: () => {
					this.clearAuth();
				}
			}, {
				logger: this.logger,
				refreshTokenLeewaySeconds: r,
				initialAuthTokenReuse: n.initialAuthTokenReuse ?? !1
			}), this.optimisticQueryResults = new Kc(), this.addOnTransitionHandler((e) => {
				t(e.queries.map((e) => e.token));
			}), this._nextRequestId = 0, this._sessionId = Ol(this.logger);
			let { unsavedChangesWarning: d } = n;
			if (typeof window > "u" || window.addEventListener === void 0) {
				if (d === !0) throw Error("unsavedChangesWarning requested, but window.addEventListener not found! Remove {unsavedChangesWarning: true} from Convex client options.");
			} else d !== !1 && window.addEventListener("beforeunload", (e) => {
				if (this.requestManager.hasIncompleteRequests()) {
					e.preventDefault();
					let t = "Are you sure you want to leave? Your changes may not be saved.";
					return (e || window.event).returnValue = t, t;
				}
			});
			this.webSocketManager = new El(l, {
				onOpen: (e) => {
					this.mark("convexWebSocketOpen"), this.webSocketManager.sendMessage({
						...e,
						type: "Connect",
						sessionId: this._sessionId,
						maxObservedTimestamp: this.maxObservedTimestamp
					}), this.remoteQuerySet = new sl((e) => this.state.queryPath(e), this.logger);
					let [t, n] = this.state.restart();
					n && this.webSocketManager.sendMessage(n), this.webSocketManager.sendMessage(t);
					for (let e of this.requestManager.restart()) this.webSocketManager.sendMessage(e);
				},
				onResume: () => {
					let [e, t] = this.state.resume();
					t && this.webSocketManager.sendMessage(t), e && this.webSocketManager.sendMessage(e);
					for (let e of this.requestManager.resume()) this.webSocketManager.sendMessage(e);
				},
				onMessage: (e) => {
					switch (this.firstMessageReceived || (this.firstMessageReceived = !0, this.mark("convexFirstMessageReceived"), this.reportMarks()), e.type) {
						case "Transition": {
							this.observedTimestamp(e.endVersion.ts), this.authenticationManager.onTransition(e), this.remoteQuerySet.transition(e), this.state.transition(e);
							let t = this.requestManager.removeCompleted(this.remoteQuerySet.timestamp());
							this.notifyOnQueryResultChanges(t);
							break;
						}
						case "MutationResponse": {
							e.success && this.observedTimestamp(e.ts);
							let t = this.requestManager.onResponse(e);
							t !== null && this.notifyOnQueryResultChanges(/* @__PURE__ */ new Map([[t.requestId, t.result]]));
							break;
						}
						case "ActionResponse":
							this.requestManager.onResponse(e);
							break;
						case "AuthError":
							this.authenticationManager.onAuthError(e);
							break;
						case "FatalError": {
							let t = cc(this.logger, e.error);
							throw this.webSocketManager.terminate(), t;
						}
					}
					return { hasSyncedPastLastReconnect: this.hasSyncedPastLastReconnect() };
				},
				onServerDisconnectError: n.onServerDisconnectError
			}, i, this.logger, this.markConnectionStateDirty, this.debug), this.mark("convexClientConstructed"), n.expectAuth && u();
		}
		hasSyncedPastLastReconnect() {
			return this.requestManager.hasSyncedPastLastReconnect() && this.state.hasSyncedPastLastReconnect();
		}
		observedTimestamp(e) {
			(this.maxObservedTimestamp === void 0 || this.maxObservedTimestamp.lessThanOrEqual(e)) && (this.maxObservedTimestamp = e);
		}
		getMaxObservedTimestamp() {
			return this.maxObservedTimestamp;
		}
		notifyOnQueryResultChanges(e) {
			let t = this.remoteQuerySet.remoteQueryResults(), n = /* @__PURE__ */ new Map();
			for (let [e, r] of t) {
				let t = this.state.queryToken(e);
				if (t !== null) {
					let i = {
						result: r,
						udfPath: this.state.queryPath(e),
						args: this.state.queryArgs(e)
					};
					n.set(t, i);
				}
			}
			let r = this.optimisticQueryResults.ingestQueryResultsFromServer(n, new Set(e.keys()));
			this.handleTransition({
				queries: r.map((e) => ({
					token: e,
					modification: {
						kind: "Updated",
						result: this.optimisticQueryResults.rawQueryResult(e)
					}
				})),
				reflectedMutations: Array.from(e).map(([e, t]) => ({
					requestId: e,
					result: t
				})),
				timestamp: this.remoteQuerySet.timestamp()
			});
		}
		handleTransition(e) {
			for (let t of this._onTransitionFns.values()) t(e);
		}
		addOnTransitionHandler(e) {
			let t = this._transitionHandlerCounter++;
			return this._onTransitionFns.set(t, e), () => this._onTransitionFns.delete(t);
		}
		getCurrentAuthClaims() {
			let e = this.state.getAuth(), t = {};
			if (e && e.tokenType === "User") try {
				t = e ? Pl(e.value) : {};
			} catch {
				t = {};
			}
			else return;
			return {
				token: e.value,
				decoded: t
			};
		}
		setAuth(e, t, n) {
			this.authenticationManager.setConfig(e, t, n);
		}
		hasAuth() {
			return this.state.hasAuth();
		}
		setAdminAuth(e, t) {
			let n = this.state.setAdminAuth(e, t);
			this.webSocketManager.sendMessage(n);
		}
		clearAuth() {
			let e = this.state.clearAuth();
			this.webSocketManager.sendMessage(e);
		}
		subscribe(e, t, n) {
			let r = vs(t), { modification: i, queryToken: a, unsubscribe: o } = this.state.subscribe(e, r, n?.journal, n?.componentPath);
			return i !== null && this.webSocketManager.sendMessage(i), {
				queryToken: a,
				unsubscribe: () => {
					let e = o();
					e && this.webSocketManager.sendMessage(e);
				}
			};
		}
		localQueryResult(e, t) {
			let n = vc(e, vs(t));
			return this.optimisticQueryResults.queryResult(n);
		}
		localQueryResultByToken(e) {
			return this.optimisticQueryResults.queryResult(e);
		}
		hasLocalQueryResultByToken(e) {
			return this.optimisticQueryResults.hasQueryResult(e);
		}
		localQueryLogs(e, t) {
			let n = vc(e, vs(t));
			return this.optimisticQueryResults.queryLogs(n);
		}
		queryJournal(e, t) {
			let n = vc(e, vs(t));
			return this.state.queryJournal(n);
		}
		connectionState() {
			let e = this.webSocketManager.connectionState();
			return {
				hasInflightRequests: this.requestManager.hasInflightRequests(),
				isWebSocketConnected: e.isConnected,
				hasEverConnected: e.hasEverConnected,
				connectionCount: e.connectionCount,
				connectionRetries: e.connectionRetries,
				timeOfOldestInflightRequest: this.requestManager.timeOfOldestInflightRequest(),
				inflightMutations: this.requestManager.inflightMutations(),
				inflightActions: this.requestManager.inflightActions()
			};
		}
		subscribeToConnectionState(e) {
			let t = this.nextConnectionStateSubscriberId++;
			return this.connectionStateSubscribers.set(t, e), () => {
				this.connectionStateSubscribers.delete(t);
			};
		}
		async mutation(e, t, n) {
			let r = await this.mutationInternal(e, t, n);
			if (!r.success) throw r.errorData === void 0 ? Error(lc("mutation", e, r)) : uc(r, new $s(lc("mutation", e, r)));
			return r.value;
		}
		async mutationInternal(e, t, n, r) {
			let { mutationPromise: i } = this.enqueueMutation(e, t, n, r);
			return i;
		}
		enqueueMutation(e, t, n, r) {
			let i = vs(t);
			this.tryReportLongDisconnect();
			let a = this.nextRequestId;
			if (this._nextRequestId++, n !== void 0) {
				let e = n.optimisticUpdate;
				if (e !== void 0) {
					let t = this.optimisticQueryResults.applyOptimisticUpdate((t) => {
						e(t, i) instanceof Promise && this.logger.warn("Optimistic update handler returned a Promise. Optimistic updates should be synchronous.");
					}, a).map((e) => {
						let t = this.localQueryResultByToken(e);
						return {
							token: e,
							modification: {
								kind: "Updated",
								result: t === void 0 ? void 0 : {
									success: !0,
									value: t,
									logLines: []
								}
							}
						};
					});
					this.handleTransition({
						queries: t,
						reflectedMutations: [],
						timestamp: this.remoteQuerySet.timestamp()
					});
				}
			}
			let o = {
				type: "Mutation",
				requestId: a,
				udfPath: e,
				componentPath: r,
				args: [Ms(i)]
			}, s = this.webSocketManager.sendMessage(o);
			return {
				requestId: a,
				mutationPromise: this.requestManager.request(o, s)
			};
		}
		async action(e, t) {
			let n = await this.actionInternal(e, t);
			if (!n.success) throw n.errorData === void 0 ? Error(lc("action", e, n)) : uc(n, new $s(lc("action", e, n)));
			return n.value;
		}
		async actionInternal(e, t, n) {
			let r = vs(t), i = this.nextRequestId;
			this._nextRequestId++, this.tryReportLongDisconnect();
			let a = {
				type: "Action",
				requestId: i,
				udfPath: e,
				componentPath: n,
				args: [Ms(r)]
			}, o = this.webSocketManager.sendMessage(a);
			return this.requestManager.request(a, o);
		}
		async close() {
			return this.authenticationManager.stop(), this.webSocketManager.terminate();
		}
		get url() {
			return this.address;
		}
		get nextRequestId() {
			return this._nextRequestId;
		}
		get sessionId() {
			return this._sessionId;
		}
		reportMarks() {
			if (this.debug) {
				let e = Kl(this.sessionId);
				this.webSocketManager.sendMessage({
					type: "Event",
					eventType: "ClientConnect",
					event: e
				});
			}
		}
		tryReportLongDisconnect() {
			if (!this.debug) return;
			let e = this.connectionState().timeOfOldestInflightRequest;
			if (e === null || Date.now() - e.getTime() <= 6e4) return;
			let t = `${this.address}/api/debug_event`;
			fetch(t, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Convex-Client": `npm-${nc}`
				},
				body: JSON.stringify({ event: "LongWebsocketDisconnect" })
			}).then((e) => {
				e.ok || this.logger.warn("Analytics request failed with response:", e.body);
			}).catch((e) => {
				this.logger.warn("Analytics response failed with error:", e);
			});
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/browser/sync/pagination.js
function eu(e) {
	if (typeof e != "object" || !e || !Array.isArray(e.page) || typeof e.isDone != "boolean" || typeof e.continueCursor != "string") throw Error(`Not a valid paginated query result: ${e?.toString()}`);
	return e;
}
var tu, nu, ru, iu, au = G((() => {
	bc(), rl(), tu = Object.defineProperty, nu = (e, t, n) => t in e ? tu(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, ru = (e, t, n) => nu(e, typeof t == "symbol" ? t : t + "", n), iu = class {
		constructor(e, t) {
			this.client = e, this.onTransition = t, ru(this, "paginatedQuerySet", /* @__PURE__ */ new Map()), ru(this, "lastTransitionTs"), this.lastTransitionTs = Zc.fromNumber(0), this.client.addOnTransitionHandler((e) => this.onBaseTransition(e));
		}
		subscribe(e, t, n) {
			let r = _c(e), i = yc(r, t, n), a = () => this.removePaginatedQuerySubscriber(i), o = this.paginatedQuerySet.get(i);
			return o ? (o.numSubscribers += 1, {
				paginatedQueryToken: i,
				unsubscribe: a
			}) : (this.paginatedQuerySet.set(i, {
				token: i,
				canonicalizedUdfPath: r,
				args: t,
				numSubscribers: 1,
				options: { initialNumItems: n.initialNumItems },
				nextPageKey: 0,
				pageKeys: [],
				pageKeyToQuery: /* @__PURE__ */ new Map(),
				ongoingSplits: /* @__PURE__ */ new Map(),
				skip: !1,
				id: n.id
			}), this.addPageToPaginatedQuery(i, null, n.initialNumItems), {
				paginatedQueryToken: i,
				unsubscribe: a
			});
		}
		localQueryResult(e, t, n) {
			let r = yc(_c(e), t, n);
			return this.localQueryResultByToken(r);
		}
		localQueryResultByToken(e) {
			let t = this.paginatedQuerySet.get(e);
			if (!t) return;
			let n = this.activePageQueryTokens(t);
			if (n.length === 0) return {
				results: [],
				status: "LoadingFirstPage",
				loadMore: (t) => this.loadMoreOfPaginatedQuery(e, t)
			};
			let r = [], i = !1, a = !1;
			for (let e of n) {
				let t = this.client.localQueryResultByToken(e);
				if (t === void 0) {
					i = !0, a = !1;
					continue;
				}
				let n = eu(t);
				r = r.concat(n.page), a = !!n.isDone;
			}
			let o;
			return o = i ? r.length === 0 ? "LoadingFirstPage" : "LoadingMore" : a ? "Exhausted" : "CanLoadMore", {
				results: r,
				status: o,
				loadMore: (t) => this.loadMoreOfPaginatedQuery(e, t)
			};
		}
		onBaseTransition(e) {
			let t = e.queries.map((e) => e.token), n = this.queriesContainingTokens(t), r = [];
			n.length > 0 && (this.processPaginatedQuerySplits(n, (e) => this.client.localQueryResultByToken(e)), r = n.map((e) => ({
				token: e,
				modification: {
					kind: "Updated",
					result: this.localQueryResultByToken(e)
				}
			})));
			let i = {
				...e,
				paginatedQueries: r
			};
			this.onTransition(i);
		}
		loadMoreOfPaginatedQuery(e, t) {
			this.mustGetPaginatedQuery(e);
			let n = this.queryTokenForLastPageOfPaginatedQuery(e), r = this.client.localQueryResultByToken(n);
			if (!r) return !1;
			let i = eu(r);
			if (i.isDone) return !1;
			this.addPageToPaginatedQuery(e, i.continueCursor, t);
			let a = {
				timestamp: this.lastTransitionTs,
				reflectedMutations: [],
				queries: [],
				paginatedQueries: [{
					token: e,
					modification: {
						kind: "Updated",
						result: this.localQueryResultByToken(e)
					}
				}]
			};
			return this.onTransition(a), !0;
		}
		queriesContainingTokens(e) {
			if (e.length === 0) return [];
			let t = [], n = new Set(e);
			for (let [e, r] of this.paginatedQuerySet) for (let i of this.allQueryTokens(r)) if (n.has(i)) {
				t.push(e);
				break;
			}
			return t;
		}
		processPaginatedQuerySplits(e, t) {
			for (let n of e) {
				let e = this.mustGetPaginatedQuery(n), { ongoingSplits: r, pageKeyToQuery: i, pageKeys: a } = e;
				for (let [n, [a, o]] of r) t(i.get(a).queryToken) !== void 0 && t(i.get(o).queryToken) !== void 0 && this.completePaginatedQuerySplit(e, n, a, o);
				for (let n of a) {
					if (r.has(n)) continue;
					let a = i.get(n);
					if (!a) throw Error(`No page query for active pageKey ${n}`);
					let o = t(a.queryToken);
					if (!o) continue;
					let s = eu(o);
					s.splitCursor && (s.pageStatus === "SplitRecommended" || s.pageStatus === "SplitRequired" || s.page.length > e.options.initialNumItems * 2) && this.splitPaginatedQueryPage(e, n, a.cursor, s.splitCursor, s.continueCursor);
				}
			}
		}
		splitPaginatedQueryPage(e, t, n, r, i) {
			let a = e.nextPageKey++, o = e.nextPageKey++, s = {
				numItems: e.options.initialNumItems,
				id: e.id
			}, c = this.client.subscribe(e.canonicalizedUdfPath, {
				...e.args,
				paginationOpts: {
					...s,
					cursor: n,
					endCursor: r
				}
			});
			e.pageKeyToQuery.set(a, {
				...c,
				cursor: n
			});
			let l = this.client.subscribe(e.canonicalizedUdfPath, {
				...e.args,
				paginationOpts: {
					...s,
					cursor: r,
					endCursor: i
				}
			});
			e.pageKeyToQuery.set(o, {
				...l,
				cursor: r
			}), e.ongoingSplits.set(t, [a, o]);
		}
		addPageToPaginatedQuery(e, t, n) {
			let r = this.mustGetPaginatedQuery(e), i = r.nextPageKey++, a = {
				cursor: t,
				numItems: n,
				id: r.id
			}, o = {
				...r.args,
				paginationOpts: a
			}, s = this.client.subscribe(r.canonicalizedUdfPath, o);
			return r.pageKeys.push(i), r.pageKeyToQuery.set(i, {
				...s,
				cursor: t
			}), s;
		}
		removePaginatedQuerySubscriber(e) {
			let t = this.paginatedQuerySet.get(e);
			if (t && (--t.numSubscribers, !(t.numSubscribers > 0))) {
				for (let e of t.pageKeyToQuery.values()) e.unsubscribe();
				this.paginatedQuerySet.delete(e);
			}
		}
		completePaginatedQuerySplit(e, t, n, r) {
			let i = e.pageKeyToQuery.get(t);
			e.pageKeyToQuery.delete(t);
			let a = e.pageKeys.indexOf(t);
			e.pageKeys.splice(a, 1, n, r), e.ongoingSplits.delete(t), i.unsubscribe();
		}
		activePageQueryTokens(e) {
			return e.pageKeys.map((t) => e.pageKeyToQuery.get(t).queryToken);
		}
		allQueryTokens(e) {
			return Array.from(e.pageKeyToQuery.values()).map((e) => e.queryToken);
		}
		queryTokenForLastPageOfPaginatedQuery(e) {
			let t = this.mustGetPaginatedQuery(e), n = t.pageKeys[t.pageKeys.length - 1];
			if (n === void 0) throw Error(`No pages for paginated query ${e}`);
			return t.pageKeyToQuery.get(n).queryToken;
		}
		mustGetPaginatedQuery(e) {
			let t = this.paginatedQuerySet.get(e);
			if (!t) throw Error("paginated query no longer exists for token " + e);
			return t;
		}
	};
})), ou = G((() => {
	$l(), Vc(), au(), bc(), rc(), tc(), gc();
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/react/use_subscription.js
function su({ getCurrentValue: e, subscribe: t }) {
	let [n, r] = _(() => ({
		getCurrentValue: e,
		subscribe: t,
		value: e()
	})), i = n.value;
	return (n.getCurrentValue !== e || n.subscribe !== t) && (i = e(), r({
		getCurrentValue: e,
		subscribe: t,
		value: i
	})), d(() => {
		let n = !1, i = () => {
			n || r((n) => {
				if (n.getCurrentValue !== e || n.subscribe !== t) return n;
				let r = e();
				return n.value === r ? n : {
					...n,
					value: r
				};
			});
		}, a = t(i);
		return i(), () => {
			n = !0, a();
		};
	}, [e, t]), i;
}
var cu = G((() => {}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/react/client.js
function lu(e, t, n) {
	function r(r) {
		return hu(r), t.mutation(e, r, { optimisticUpdate: n });
	}
	return r.withOptimisticUpdate = function(r) {
		if (n !== void 0) throw Error(`Already specified optimistic update for mutation ${Rc(e)}`);
		return lu(e, t, r);
	}, r;
}
function uu(e, t) {
	return function(n) {
		return t.action(e, n);
	};
}
function du() {
	return l(xu);
}
function fu(e, ...t) {
	let n = t[0] === "skip", r = t[0] === "skip" ? {} : vs(t[0]), i = typeof e == "string" ? zc(e) : e, a = Rc(i), o = ku(h(() => n ? {} : { query: {
		query: i,
		args: r
	} }, [
		JSON.stringify(Ms(r)),
		a,
		n
	])).query;
	if (o instanceof Error) throw o;
	return o;
}
function pu(e) {
	let t = typeof e == "string" ? zc(e) : e, n = l(xu);
	if (n === void 0) throw Error("Could not find Convex client! `useMutation` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app");
	return h(() => lu(t, n), [n, Rc(t)]);
}
function mu(e) {
	let t = l(xu), n = typeof e == "string" ? zc(e) : e;
	if (t === void 0) throw Error("Could not find Convex client! `useAction` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app");
	return h(() => uu(n, t), [t, Rc(n)]);
}
function hu(e) {
	if (typeof e == "object" && e && "bubbles" in e && "persist" in e && "isDefaultPrevented" in e) throw Error("Convex function called with SyntheticEvent object. Did you use a Convex function as an event handler directly? Event handlers like onClick receive an event object as their first argument. These SyntheticEvent objects are not valid Convex values. Try wrapping the function like `const handler = () => myMutation();` and using `handler` in the event handler.");
}
var gu, _u, vu, yu, bu, xu, Su, Cu = G((() => {
	if (ou(), tc(), ju(), Vc(), gc(), au(), gu = Object.defineProperty, _u = (e, t, n) => t in e ? gu(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, vu = (e, t, n) => _u(e, typeof t == "symbol" ? t : t + "", n), yu = 5e3, e === void 0) throw Error("Required dependency 'react' not found");
	bu = class {
		constructor(e, t) {
			if (vu(this, "address"), vu(this, "cachedSync"), vu(this, "cachedPaginatedQueryClient"), vu(this, "listeners"), vu(this, "options"), vu(this, "closed", !1), vu(this, "_logger"), vu(this, "adminAuth"), vu(this, "fakeUserIdentity"), e === void 0) throw Error("No address provided to ConvexReactClient.\nIf trying to deploy to production, make sure to follow all the instructions found at https://docs.convex.dev/production/hosting/\nIf running locally, make sure to run `convex dev` and ensure the .env.local file is populated.");
			if (typeof e != "string") throw Error(`ConvexReactClient requires a URL like 'https://happy-otter-123.convex.cloud', received something of type ${typeof e} instead.`);
			if (!e.includes("://")) throw Error("Provided address was not an absolute URL.");
			this.address = e, this.listeners = /* @__PURE__ */ new Map(), this._logger = t?.logger === !1 ? oc({ verbose: t?.verbose ?? !1 }) : t?.logger !== !0 && t?.logger ? t.logger : ac({ verbose: t?.verbose ?? !1 }), this.options = {
				...t,
				logger: this._logger
			};
		}
		get url() {
			return this.address;
		}
		get sync() {
			if (this.closed) throw Error("ConvexReactClient has already been closed.");
			return this.cachedSync || (this.cachedSync = this.options.baseClient ?? new Ql(this.address, () => {}, this.options), this.adminAuth && this.cachedSync.setAdminAuth(this.adminAuth, this.fakeUserIdentity), this.cachedPaginatedQueryClient = new iu(this.cachedSync, (e) => this.handleTransition(e))), this.cachedSync;
		}
		get paginatedQueryClient() {
			if (this.sync, this.cachedPaginatedQueryClient) return this.cachedPaginatedQueryClient;
			throw Error("Should already be instantiated");
		}
		setAuth(e, t, n) {
			if (typeof e == "string") throw Error("Passing a string to ConvexReactClient.setAuth is no longer supported, please upgrade to passing in an async function to handle reauthentication.");
			this.sync.setAuth(e, t ?? (() => {}), n);
		}
		clearAuth() {
			this.sync.clearAuth();
		}
		setAdminAuth(e, t) {
			if (this.adminAuth = e, this.fakeUserIdentity = t, this.closed) throw Error("ConvexReactClient has already been closed.");
			this.cachedSync && this.sync.setAdminAuth(e, t);
		}
		watchQuery(e, ...t) {
			let [n, r] = t, i = Rc(e);
			return {
				onUpdate: (e) => {
					let { queryToken: t, unsubscribe: a } = this.sync.subscribe(i, n, r), o = this.listeners.get(t);
					return o === void 0 ? this.listeners.set(t, /* @__PURE__ */ new Set([e])) : o.add(e), () => {
						if (this.closed) return;
						let n = this.listeners.get(t);
						n.delete(e), n.size === 0 && this.listeners.delete(t), a();
					};
				},
				localQueryResult: () => {
					if (this.cachedSync) return this.cachedSync.localQueryResult(i, n);
				},
				localQueryLogs: () => {
					if (this.cachedSync) return this.cachedSync.localQueryLogs(i, n);
				},
				journal: () => {
					if (this.cachedSync) return this.cachedSync.queryJournal(i, n);
				}
			};
		}
		prewarmQuery(e) {
			let t = e.extendSubscriptionFor ?? yu, n = this.watchQuery(e.query, e.args || {}).onUpdate(() => {});
			setTimeout(n, t);
		}
		watchPaginatedQuery(e, t, n) {
			let r = Rc(e);
			return {
				onUpdate: (e) => {
					let { paginatedQueryToken: i, unsubscribe: a } = this.paginatedQueryClient.subscribe(r, t || {}, n), o = this.listeners.get(i);
					return o === void 0 ? this.listeners.set(i, /* @__PURE__ */ new Set([e])) : o.add(e), () => {
						if (this.closed) return;
						let t = this.listeners.get(i);
						t.delete(e), t.size === 0 && this.listeners.delete(i), a();
					};
				},
				localQueryResult: () => this.paginatedQueryClient.localQueryResult(r, t, n)
			};
		}
		mutation(e, ...t) {
			let [n, r] = t, i = Rc(e);
			return this.sync.mutation(i, n, r);
		}
		action(e, ...t) {
			let n = Rc(e);
			return this.sync.action(n, ...t);
		}
		query(e, ...t) {
			let n = this.watchQuery(e, ...t), r = n.localQueryResult();
			return r === void 0 ? new Promise((e, t) => {
				let r = n.onUpdate(() => {
					r();
					try {
						e(n.localQueryResult());
					} catch (e) {
						t(e);
					}
				});
			}) : Promise.resolve(r);
		}
		connectionState() {
			return this.sync.connectionState();
		}
		subscribeToConnectionState(e) {
			return this.sync.subscribeToConnectionState(e);
		}
		get logger() {
			return this._logger;
		}
		async close() {
			if (this.closed = !0, this.listeners = /* @__PURE__ */ new Map(), this.cachedPaginatedQueryClient &&= void 0, this.cachedSync) {
				let e = this.cachedSync;
				this.cachedSync = void 0, await e.close();
			}
		}
		handleTransition(e) {
			let t = e.queries.map((e) => e.token), n = e.paginatedQueries.map((e) => e.token);
			this.transition([...t, ...n]);
		}
		transition(e) {
			for (let t of e) {
				let e = this.listeners.get(t);
				if (e) for (let t of e) t();
			}
		}
	}, xu = e.createContext(void 0), Su = ({ client: t, children: n }) => e.createElement(xu.Provider, { value: t }, n);
})), wu, Tu, Eu, Du, Ou = G((() => {
	tc(), Vc(), wu = Object.defineProperty, Tu = (e, t, n) => t in e ? wu(e, t, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : e[t] = n, Eu = (e, t, n) => Tu(e, typeof t == "symbol" ? t : t + "", n), Du = class {
		constructor(e) {
			Eu(this, "createWatch"), Eu(this, "queries"), Eu(this, "listeners"), this.createWatch = e, this.queries = {}, this.listeners = /* @__PURE__ */ new Set();
		}
		setQueries(e) {
			for (let t of Object.keys(e)) {
				let { query: n, args: r, paginationOptions: i } = e[t];
				if (Rc(n), this.queries[t] === void 0) this.addQuery(t, n, r, i ? { paginationOptions: i } : {});
				else {
					let e = this.queries[t];
					(Rc(n) !== Rc(e.query) || JSON.stringify(Ms(r)) !== JSON.stringify(Ms(e.args)) || JSON.stringify(i) !== JSON.stringify(e.paginationOptions)) && (this.removeQuery(t), this.addQuery(t, n, r, i ? { paginationOptions: i } : {}));
				}
			}
			for (let t of Object.keys(this.queries)) e[t] === void 0 && this.removeQuery(t);
		}
		subscribe(e) {
			return this.listeners.add(e), () => {
				this.listeners.delete(e);
			};
		}
		getLocalResults(e) {
			let t = {};
			for (let n of Object.keys(e)) {
				let { query: r, args: i } = e[n], a = e[n].paginationOptions;
				Rc(r);
				let o = this.createWatch(r, i, a ? { paginationOptions: a } : {}), s;
				try {
					s = o.localQueryResult();
				} catch (e) {
					if (e instanceof Error) s = e;
					else throw e;
				}
				t[n] = s;
			}
			return t;
		}
		setCreateWatch(e) {
			this.createWatch = e;
			for (let e of Object.keys(this.queries)) {
				let { query: t, args: n, watch: r, paginationOptions: i } = this.queries[e], a = "journal" in r ? r.journal() : void 0;
				this.removeQuery(e), this.addQuery(e, t, n, {
					...a ? { journal: a } : [],
					...i ? { paginationOptions: i } : {}
				});
			}
		}
		destroy() {
			for (let e of Object.keys(this.queries)) this.removeQuery(e);
			this.listeners = /* @__PURE__ */ new Set();
		}
		addQuery(e, t, n, { paginationOptions: r, journal: i }) {
			if (this.queries[e] !== void 0) throw Error(`Tried to add a new query with identifier ${e} when it already exists.`);
			let a = this.createWatch(t, n, {
				...i ? { journal: i } : [],
				...r ? { paginationOptions: r } : {}
			}), o = a.onUpdate(() => this.notifyListeners());
			this.queries[e] = {
				query: t,
				args: n,
				watch: a,
				unsubscribe: o,
				...r ? { paginationOptions: r } : {}
			};
		}
		removeQuery(e) {
			let t = this.queries[e];
			if (t === void 0) throw Error(`No query found with identifier ${e}.`);
			t.unsubscribe(), delete this.queries[e];
		}
		notifyListeners() {
			for (let e of this.listeners) e();
		}
	};
}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/react/use_queries.js
function ku(e) {
	let t = du();
	if (t === void 0) throw Error("Could not find Convex client! `useQuery` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app");
	return Au(e, h(() => (e, n, { journal: r, paginationOptions: i }) => i ? t.watchPaginatedQuery(e, n, i) : t.watchQuery(e, n, r ? { journal: r } : {}), [t]));
}
function Au(e, t) {
	let [n] = _(() => new Du(t));
	return n.createWatch !== t && n.setCreateWatch(t), d(() => () => n.destroy(), [n]), su(h(() => ({
		getCurrentValue: () => n.getLocalResults(e),
		subscribe: (t) => (n.setQueries(e), n.subscribe(t))
	}), [n, e]));
}
var ju = G((() => {
	Cu(), Ou(), cu();
})), Mu = G((() => {}));
// ../../node_modules/.pnpm/convex@1.52.0_react@19.3.0/node_modules/convex/dist/esm/react/ConvexAuthState.js
function Nu() {
	let e = l(Lu);
	if (e === void 0) throw Error("Could not find `ConvexProviderWithAuth` (or `ConvexProviderWithClerk` or `ConvexProviderWithAuth0`) as an ancestor component. This component may be missing, or you might have two instances of the `convex/react` module loaded in your project.");
	return e;
}
function Pu({ children: t, client: n, useAuth: r }) {
	let { isLoading: i, isAuthenticated: a, fetchAccessToken: o } = r(), [s, c] = _(null), [l, u] = _(!1);
	i && s !== null && (c(null), u(!1)), !i && !a && s !== !1 && (c(!1), u(!1));
	let d = a && (s ?? !1), f = s === null, p = l && d, m = h(() => ({
		isLoading: f,
		isAuthenticated: d,
		isRefreshing: p
	}), [
		f,
		d,
		p
	]);
	return /* @__PURE__ */ e.createElement(Lu.Provider, { value: m }, /* @__PURE__ */ e.createElement(Fu, {
		authProviderAuthenticated: a,
		fetchAccessToken: o,
		authProviderLoading: i,
		client: n,
		setIsConvexAuthenticated: c,
		setIsRefreshing: u
	}), /* @__PURE__ */ e.createElement(Su, { client: n }, t), /* @__PURE__ */ e.createElement(Iu, {
		authProviderAuthenticated: a,
		fetchAccessToken: o,
		authProviderLoading: i,
		client: n,
		setIsConvexAuthenticated: c,
		setIsRefreshing: u
	}));
}
function Fu({ authProviderAuthenticated: e, fetchAccessToken: t, authProviderLoading: n, client: r, setIsConvexAuthenticated: i, setIsRefreshing: a }) {
	return d(() => {
		let n = !0;
		if (e) return r.setAuth(t, (e) => {
			n && i(() => e);
		}, (e) => {
			n && a(e);
		}), () => {
			n = !1, i((e) => !e && null), a(!1);
		};
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]), null;
}
function Iu({ authProviderAuthenticated: e, fetchAccessToken: t, authProviderLoading: n, client: r, setIsConvexAuthenticated: i, setIsRefreshing: a }) {
	return d(() => {
		if (e) return () => {
			r.clearAuth(), i(() => null), a(!1);
		};
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]), null;
}
var Lu, Ru = G((() => {
	Cu(), Lu = r(void 0);
})), zu = G((() => {})), Bu = G((() => {})), Vu = G((() => {
	Mu(), Vc(), Ks(), ju(), ec(), Cu(), zu(), Ru(), Bu(), cu();
})), Hu, Uu, Wu = G((() => {
	Hu = () => "Deno" in globalThis, Uu = () => "Bun" in globalThis;
}));
// ../../node_modules/.pnpm/@better-auth+core@1.7.32_@better-auth+utils@0.5.3_@better-fetch+fetch@1.3.3_better-call_2bda009d01a1320b1408b98767599aa7/node_modules/@better-auth/core/dist/env/env-impl.mjs
function Gu(e, t) {
	return typeof process < "u" && process.env ? process.env[e] ?? t : Hu() ? Deno.env.get(e) ?? t : Uu() ? Bun.env[e] ?? t : t;
}
var Ku, qu, Ju, Yu = G((() => {
	Wu(), Ku = Object.create(null), qu = (e) => globalThis.process?.env || globalThis.Deno?.env.toObject() || globalThis.__env__ || (e ? Ku : globalThis), Ju = new Proxy(Ku, {
		get(e, t) {
			return qu()[t] ?? Ku[t];
		},
		has(e, t) {
			return t in qu() || t in Ku;
		},
		set(e, t, n) {
			let r = qu(!0);
			return r[t] = n, !0;
		},
		deleteProperty(e, t) {
			if (!t) return !1;
			let n = qu(!0);
			return delete n[t], !0;
		},
		ownKeys() {
			let e = qu(!0);
			return Object.keys(e);
		}
	}), Ju.NODE_ENV, Object.freeze({
		get BETTER_AUTH_SECRET() {
			return Gu("BETTER_AUTH_SECRET");
		},
		get AUTH_SECRET() {
			return Gu("AUTH_SECRET");
		},
		get BETTER_AUTH_TELEMETRY() {
			return Gu("BETTER_AUTH_TELEMETRY");
		},
		get BETTER_AUTH_TELEMETRY_ID() {
			return Gu("BETTER_AUTH_TELEMETRY_ID");
		},
		get NODE_ENV() {
			return Gu("NODE_ENV", "development");
		},
		get PACKAGE_VERSION() {
			return Gu("PACKAGE_VERSION", "0.0.0");
		},
		get BETTER_AUTH_TELEMETRY_ENDPOINT() {
			return Gu("BETTER_AUTH_TELEMETRY_ENDPOINT", "");
		}
	});
})), Xu = G((() => {
	Yu();
}));
// ../../node_modules/.pnpm/better-call@1.4.6_zod@4.6.7/node_modules/better-call/dist/error.mjs
function Zu() {
	let e = Object.getOwnPropertyDescriptor(Error, "stackTraceLimit");
	return e === void 0 ? Object.isExtensible(Error) : Object.prototype.hasOwnProperty.call(e, "writable") ? e.writable : e.set !== void 0;
}
function Qu(e) {
	let t = e.split("\n    at ");
	return t.length <= 1 ? e : (t.splice(1, 1), t.join("\n    at "));
}
function $u(e, t) {
	class n extends e {
		#e;
		constructor(...e) {
			if (Zu()) {
				let t = Error.stackTraceLimit;
				Error.stackTraceLimit = 0, super(...e), Error.stackTraceLimit = t;
			} else super(...e);
			let t = (/* @__PURE__ */ Error()).stack;
			t && (this.#e = Qu(t.replace(/^Error/, this.name)));
		}
		get errorStack() {
			return this.#e;
		}
	}
	return Object.defineProperty(n.prototype, "constructor", {
		get() {
			return t;
		},
		enumerable: !1,
		configurable: !0
	}), n;
}
var ed, td, nd = G((() => {
	ed = {
		OK: 200,
		CREATED: 201,
		ACCEPTED: 202,
		NO_CONTENT: 204,
		MULTIPLE_CHOICES: 300,
		MOVED_PERMANENTLY: 301,
		FOUND: 302,
		SEE_OTHER: 303,
		NOT_MODIFIED: 304,
		TEMPORARY_REDIRECT: 307,
		BAD_REQUEST: 400,
		UNAUTHORIZED: 401,
		PAYMENT_REQUIRED: 402,
		FORBIDDEN: 403,
		NOT_FOUND: 404,
		METHOD_NOT_ALLOWED: 405,
		NOT_ACCEPTABLE: 406,
		PROXY_AUTHENTICATION_REQUIRED: 407,
		REQUEST_TIMEOUT: 408,
		CONFLICT: 409,
		GONE: 410,
		LENGTH_REQUIRED: 411,
		PRECONDITION_FAILED: 412,
		PAYLOAD_TOO_LARGE: 413,
		URI_TOO_LONG: 414,
		UNSUPPORTED_MEDIA_TYPE: 415,
		RANGE_NOT_SATISFIABLE: 416,
		EXPECTATION_FAILED: 417,
		"I'M_A_TEAPOT": 418,
		MISDIRECTED_REQUEST: 421,
		UNPROCESSABLE_ENTITY: 422,
		LOCKED: 423,
		FAILED_DEPENDENCY: 424,
		TOO_EARLY: 425,
		UPGRADE_REQUIRED: 426,
		PRECONDITION_REQUIRED: 428,
		TOO_MANY_REQUESTS: 429,
		REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
		UNAVAILABLE_FOR_LEGAL_REASONS: 451,
		INTERNAL_SERVER_ERROR: 500,
		NOT_IMPLEMENTED: 501,
		BAD_GATEWAY: 502,
		SERVICE_UNAVAILABLE: 503,
		GATEWAY_TIMEOUT: 504,
		HTTP_VERSION_NOT_SUPPORTED: 505,
		VARIANT_ALSO_NEGOTIATES: 506,
		INSUFFICIENT_STORAGE: 507,
		LOOP_DETECTED: 508,
		NOT_EXTENDED: 510,
		NETWORK_AUTHENTICATION_REQUIRED: 511
	}, td = class extends Error {
		status;
		body;
		headers;
		statusCode;
		constructor(e = "INTERNAL_SERVER_ERROR", t = void 0, n = {}, r = typeof e == "number" ? e : ed[e]) {
			if (super(t?.message, t && "cause" in t ? { cause: t.cause } : void 0), this.status = e, this.body = t, this.headers = n, this.statusCode = r, this.name = "APIError", this.status = e, this.headers = n, this.statusCode = r, t && "cause" in t) {
				let { cause: e, ...n } = t;
				this.body = Object.defineProperty(n, "cause", {
					value: e,
					writable: !0,
					configurable: !0
				});
			} else this.body = t;
		}
	}, $u(td, Error);
})), rd, id = G((() => {
	nd(), rd = class extends Error {
		constructor(e, t) {
			super(e, t), this.name = "BetterAuthError", this.message = e, this.stack = "";
		}
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/utils/url.mjs
function ad(e) {
	let t = e.length;
	for (; t > 0 && e.charCodeAt(t - 1) === fd;) t--;
	return t === e.length ? e : e.slice(0, t);
}
function od(e) {
	try {
		return (ad(new URL(e).pathname) || "/") !== "/";
	} catch {
		throw new rd(`Invalid base URL: ${e}. Please provide a valid base URL.`);
	}
}
function sd(e) {
	try {
		let t = new URL(e);
		if (t.protocol !== "http:" && t.protocol !== "https:") throw new rd(`Invalid base URL: ${e}. URL must include 'http://' or 'https://'`);
	} catch (t) {
		throw t instanceof rd ? t : new rd(`Invalid base URL: ${e}. Please provide a valid base URL.`, { cause: t });
	}
}
function cd(e, t = "/api/auth") {
	if (sd(e), od(e)) return e;
	let n = ad(e);
	return !t || t === "/" ? n : (t = t.startsWith("/") ? t : `/${t}`, `${n}${t}`);
}
function ld(e, t) {
	return !e || e.trim() === "" ? !1 : t === "proto" ? e === "http" || e === "https" : t === "host" ? [
		/\.\./,
		/\0/,
		/[\s]/,
		/^[.]/,
		/[<>'"]/,
		/javascript:/i,
		/file:/i,
		/data:/i
	].some((t) => t.test(e)) ? !1 : /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*(:[0-9]{1,5})?$/.test(e) || /^(\d{1,3}\.){3}\d{1,3}(:[0-9]{1,5})?$/.test(e) || /^\[[0-9a-fA-F:]+\](:[0-9]{1,5})?$/.test(e) || /^localhost(:[0-9]{1,5})?$/i.test(e) : !1;
}
function ud(e, t, n, r, i) {
	if (e) return cd(e, t);
	if (r !== !1) {
		let e = Ju.BETTER_AUTH_URL || Ju.NEXT_PUBLIC_BETTER_AUTH_URL || Ju.PUBLIC_BETTER_AUTH_URL || Ju.NUXT_PUBLIC_BETTER_AUTH_URL || Ju.NUXT_PUBLIC_AUTH_URL || (Ju.BASE_URL === "/" ? void 0 : Ju.BASE_URL);
		if (e) return cd(e, t);
	}
	let a = n?.headers.get("x-forwarded-host"), o = n?.headers.get("x-forwarded-proto");
	if (a && o && i && ld(o, "proto") && ld(a, "host")) try {
		return cd(`${o}://${a}`, t);
	} catch {}
	if (n) {
		let e = dd(n.url);
		if (!e) throw new rd("Could not get origin from request. Please provide a valid base URL.");
		return cd(e, t);
	}
	if (typeof window < "u" && window.location) return cd(window.location.origin, t);
}
function dd(e) {
	try {
		let t = new URL(e);
		return t.origin === "null" ? null : t.origin;
	} catch {
		return null;
	}
}
var fd, pd = G((() => {
	Xu(), id(), fd = 47;
}));
// ../../node_modules/.pnpm/@better-auth+core@1.7.32_@better-auth+utils@0.5.3_@better-fetch+fetch@1.3.3_better-call_2bda009d01a1320b1408b98767599aa7/node_modules/@better-auth/core/dist/utils/url.mjs
function md(e) {
	let t;
	try {
		t = new URL(e);
	} catch {
		return !0;
	}
	return !hd.includes(t.protocol);
}
var hd, gd = G((() => {
	hd = [
		"javascript:",
		"data:",
		"vbscript:"
	];
})), _d, vd = G((() => {
	gd(), _d = {
		id: "redirect",
		name: "Redirect",
		hooks: { onSuccess(e) {
			if (e.data?.url && e.data?.redirect && md(e.data.url) && typeof window < "u" && window.location && window.location) try {
				window.location.href = e.data.url;
			} catch {}
		} }
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/parser.mjs
function yd(e) {
	return e instanceof Date && !isNaN(e.getTime());
}
function bd(e) {
	let t = Td.exec(e);
	if (!t) return null;
	let [, n, r, i, a, o, s, c, l, u, d] = t, f = new Date(Date.UTC(parseInt(n, 10), parseInt(r, 10) - 1, parseInt(i, 10), parseInt(a, 10), parseInt(o, 10), parseInt(s, 10), c ? parseInt(c.padEnd(3, "0"), 10) : 0));
	if (l) {
		let e = (parseInt(u, 10) * 60 + parseInt(d, 10)) * (l === "+" ? -1 : 1);
		f.setUTCMinutes(f.getUTCMinutes() + e);
	}
	return yd(f) ? f : null;
}
function xd(e, t = {}) {
	let { strict: n = !1, warnings: r = !1, reviver: i, parseDates: a = !0 } = t;
	if (typeof e != "string") return e;
	let o = e.trim(), s = o.toLowerCase();
	if (s.length <= 9 && s in wd) return wd[s];
	if (!Cd.test(o)) {
		if (n) throw SyntaxError("[better-json] Invalid JSON");
		return e;
	}
	try {
		return JSON.parse(o, (e, t) => {
			if (e === "__proto__" || e === "constructor" && t && typeof t == "object" && "prototype" in t) {
				if (n) throw Error("[better-json] Potential prototype pollution attempt detected");
				r && console.warn(`[better-json] Dropping "${e}" key to prevent prototype pollution`);
			} else {
				if (a && typeof t == "string") {
					let e = bd(t);
					if (e) return e;
				}
				return i ? i(e, t) : t;
			}
		});
	} catch (t) {
		if (n) throw t;
		return e;
	}
}
function Sd(e, t = { strict: !0 }) {
	return xd(e, t);
}
var Cd, wd, Td, Ed = G((() => {
	Cd = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/, wd = {
		true: !0,
		false: !1,
		null: null,
		undefined: void 0,
		nan: NaN,
		infinity: 1e400,
		"-infinity": -1e400
	}, Td = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,7}))?(?:Z|([+-])(\d{2}):(\d{2}))$/;
})), Dd, Od, kd, Ad, jd, Md, Nd, Pd = G((() => {
	Dd = [], Od = 0, kd = null, Ad = 4, jd = globalThis.nanostoresGlobal ||= { epoch: 0 }, Md = () => {
		let e, t;
		for (; Od < Dd.length;) {
			t = Od, Od += Ad;
			let n = kd?.get(Dd[t]);
			if (n) {
				if (!n.has(Dd[t + 1])) continue;
				n.clear();
			}
			try {
				Dd[t](Dd[t + 1].value, Dd[t + 2], Dd[t + 3]);
			} catch (t) {
				e = t;
			}
		}
		if (Dd.length = Od = 0, e) throw e;
	}, Nd = /* @__NO_SIDE_EFFECTS__ */ (e) => {
		let t = [], n = {
			eq: Object.is,
			get() {
				return n.lc || n.listen(() => {})(), n.value;
			},
			init: e,
			lc: 0,
			listen(e) {
				return n.lc = t.push(e), () => {
					kd?.get(e)?.delete(n);
					for (let t = Od; t < Dd.length;) Dd[t] === e && Dd[t + 1] === n ? Dd.splice(t, Ad) : t += Ad;
					let r = t.indexOf(e);
					~r && (t.splice(r, 1), --n.lc || n.off());
				};
			},
			notify(e, r) {
				jd.epoch++;
				let i = !Dd.length && !kd;
				for (let i of t) {
					if (kd) {
						let e = kd.get(i);
						if (e || kd.set(i, e = /* @__PURE__ */ new Set()), e.has(n)) continue;
						e.add(n);
					}
					Dd.push(i, n, e, kd ? void 0 : r);
				}
				i && Md();
			},
			off() {},
			set(e) {
				let t = n.value;
				n.eq(t, e) || (n.value = e, n.notify(t));
			},
			subscribe(e) {
				let t = n.listen(e);
				return e(n.value), t;
			},
			value: e
		};
		return n;
	};
})), Fd, Id, Ld, Rd, zd, Bd, Vd, Hd, Ud = G((() => {
	Fd = 2, Id = 5, Ld = 6, Rd = 10, zd = (e, t, n, r) => (e.events = e.events || {}, e.events[n + Rd] || (e.events[n + Rd] = r((t) => {
		e.events[n].reduceRight((e, t) => (t(e), e), {
			shared: {},
			...t
		});
	})), e.events[n] = e.events[n] || [], e.events[n].push(t), () => {
		let r = e.events[n], i = r.indexOf(t);
		~i && (r.splice(i, 1), r.length || (e.events[n + Rd](), delete e.events[n + Rd]));
	}), Bd = (e, t) => zd(e, t, Fd, (t) => {
		let n = e.set, r = e.setKey;
		return e.setKey &&= (n, i) => {
			let a;
			if (t({
				abort: () => {
					a = !0;
				},
				changed: n,
				newValue: {
					...e.value,
					[n]: i
				}
			}), !a) return r(n, i);
		}, e.set = (e) => {
			let r;
			if (t({
				abort: () => {
					r = !0;
				},
				newValue: e
			}), !r) return n(e);
		}, () => {
			e.set = n, e.setKey = r;
		};
	}), Vd = 1e3, Hd = (e, t) => zd(e, (n) => {
		let r = t(n);
		r && e.events[Ld].push(r);
	}, Id, (t) => {
		let n = e.listen;
		e.listen = (...r) => (!e.lc && !e.active && (e.active = !0, t()), n(...r));
		let r = e.off;
		return e.events[Ld] = [], e.off = () => {
			r(), setTimeout(() => {
				if (e.active && !e.lc) {
					e.active = !1;
					for (let t of e.events[Ld]) t();
					e.events[Ld] = [];
				}
			}, Vd);
		}, () => {
			e.listen = n, e.off = r;
		};
	});
}));
// ../../node_modules/.pnpm/nanostores@1.5.5/node_modules/nanostores/deep-map/path.js
function Wd(e, t) {
	let n = Gd(t), r = e;
	for (let e of n) {
		if (r == null) return;
		r = r[e];
	}
	return r;
}
function Gd(e) {
	return e.split(".").flatMap((e) => Kd(e));
}
function Kd(e) {
	if (qd.test(e)) {
		let [, t, n] = e.match(qd);
		return [...Kd(t), n];
	}
	return [e];
}
var qd, Jd = G((() => {
	qd = /(.*)\[(\d+)\]/;
}));
// ../../node_modules/.pnpm/nanostores@1.5.5/node_modules/nanostores/listen-keys/index.js
function Yd(e, t, n) {
	let r = new Set(t);
	return e.listen((i, a, o) => {
		let s = (e) => !Object.is(Wd(i, e), Wd(a, e));
		(o === void 0 ? t.some((t) => a === void 0 || (e.eqKey ? !e.eqKey(a[t], i[t], t) : s(t))) : r.has(o) || typeof o == "string" && (r.has(o.split(/\.|\[/)[0]) || !e.eqKey && a !== void 0 && t.some(s))) && n(i, a, o);
	});
}
var Xd = G((() => {
	Jd();
})), Zd = G((() => {
	Pd(), Ud(), Jd(), Xd();
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/equality.mjs
function Qd(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function $d(e, t) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!$d(e[n], t[n])) return !1;
		return !0;
	}
	if (Qd(e) && Qd(t)) {
		let n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (let r of n) if (!(r in t) || !$d(e[r], t[r])) return !1;
		return !0;
	}
	return !1;
}
function ef(e, t) {
	return Bd(e, ({ newValue: n, abort: r }) => {
		t(e.value, n) && r();
	});
}
var tf = G((() => {
	Zd();
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/query-atom.mjs
function nf(e) {
	return af in e && e[af] === !0;
}
function rf(e) {
	let t = /* @__PURE__ */ Nd(e);
	return Object.defineProperty(t, af, { value: !0 }), t;
}
var af, of = G((() => {
	Zd(), af = Symbol.for("better-auth:auth-query");
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/broadcast-channel.mjs
function sf(e = "better-auth.message") {
	return globalThis[cf] || (globalThis[cf] = new uf(e)), globalThis[cf];
}
var cf, lf, uf, df = G((() => {
	cf = Symbol.for("better-auth:broadcast-channel"), lf = () => Math.floor(Date.now() / 1e3), uf = class {
		listeners = /* @__PURE__ */ new Set();
		name;
		constructor(e = "better-auth.message") {
			this.name = e;
		}
		subscribe(e) {
			return this.listeners.add(e), () => {
				this.listeners.delete(e);
			};
		}
		post(e) {
			if (typeof window < "u") try {
				localStorage.setItem(this.name, JSON.stringify({
					...e,
					timestamp: lf()
				}));
			} catch {}
		}
		setup() {
			if (typeof window > "u" || window.addEventListener === void 0) return () => {};
			let e = window, t = (e) => {
				if (e.key !== this.name) return;
				let t = JSON.parse(e.newValue ?? "{}");
				t?.event === "session" && t?.data && this.listeners.forEach((e) => e(t));
			};
			return e.addEventListener("storage", t), () => {
				e.removeEventListener("storage", t);
			};
		}
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/focus-manager.mjs
function ff() {
	return globalThis[pf] || (globalThis[pf] = new mf()), globalThis[pf];
}
var pf, mf, hf = G((() => {
	pf = Symbol.for("better-auth:focus-manager"), mf = class {
		listeners = /* @__PURE__ */ new Set();
		subscribe(e) {
			return this.listeners.add(e), () => {
				this.listeners.delete(e);
			};
		}
		setFocused(e) {
			this.listeners.forEach((t) => t(e));
		}
		setup() {
			if (typeof window > "u" || typeof document > "u" || window.addEventListener === void 0) return () => {};
			let e = document, t = () => {
				document.visibilityState === "visible" && this.setFocused(!0);
			};
			return e.addEventListener("visibilitychange", t, !1), () => {
				e.removeEventListener("visibilitychange", t, !1);
			};
		}
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/online-manager.mjs
function gf() {
	return globalThis[_f] || (globalThis[_f] = new vf()), globalThis[_f];
}
var _f, vf, yf = G((() => {
	_f = Symbol.for("better-auth:online-manager"), vf = class {
		listeners = /* @__PURE__ */ new Set();
		isOnline = globalThis.navigator?.onLine ?? !0;
		activeSetups = 0;
		subscribe(e) {
			return this.listeners.add(e), () => {
				this.listeners.delete(e);
			};
		}
		setOnline(e) {
			this.isOnline = e, this.listeners.forEach((t) => t(e));
		}
		setup() {
			if (typeof window > "u" || window.addEventListener === void 0) return () => {};
			let e = globalThis.navigator?.onLine;
			this.activeSetups === 0 && typeof e == "boolean" && (this.isOnline = e), this.activeSetups++;
			let t = window, n = () => this.setOnline(!0), r = () => this.setOnline(!1);
			t.addEventListener("online", n, !1), t.addEventListener("offline", r, !1);
			let i = !0;
			return () => {
				i && (i = !1, this.activeSetups--, t.removeEventListener("online", n, !1), t.removeEventListener("offline", r, !1));
			};
		}
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/session-refresh.mjs
function bf(e) {
	let { fetchSession: t, shouldPollSession: n = () => !0, sessionSignal: r, options: i = {} } = e, a = i.sessionOptions?.refetchInterval ?? 0, o = i.sessionOptions?.refetchOnWindowFocus ?? !0, s = i.sessionOptions?.refetchWhenOffline ?? !1, c = {
		isInitialized: !1,
		lastSessionRequest: 0
	}, l = () => s || gf().isOnline, u = (e) => {
		if (l()) {
			if (e?.event === "storage") t();
			else if (e?.event === "poll") c.lastSessionRequest = xf(), t();
			else if (e?.event === "visibilitychange") {
				if (xf() - c.lastSessionRequest < Sf) return;
				c.lastSessionRequest = xf(), t();
			} else t();
		}
	}, d = (e) => {
		sf().post({
			event: "session",
			data: { trigger: e },
			clientId: Math.random().toString(36).substring(7)
		});
	}, f = () => {
		a && a > 0 && (c.pollInterval = setInterval(() => {
			n() && u({ event: "poll" });
		}, a * 1e3));
	}, p = () => {
		c.unsubscribeBroadcast = sf().subscribe(() => {
			u({ event: "storage" });
		});
	}, m = () => {
		o && (c.unsubscribeFocus = ff().subscribe(() => {
			u({ event: "visibilitychange" });
		}));
	}, h = () => {
		c.unsubscribeOnline = gf().subscribe((e) => {
			e && u({ event: "visibilitychange" });
		});
	}, g = () => {
		c.unsubscribeSignal = r.listen(() => {
			t();
		});
	};
	return {
		init: () => {
			c.isInitialized || (c.isInitialized = !0, g(), typeof window < "u" && (f(), p(), m(), h(), c.cleanupBroadcastSetup = sf().setup(), c.cleanupFocusSetup = ff().setup(), c.cleanupOnlineSetup = gf().setup()));
		},
		cleanup: () => {
			c.isInitialized && (c.pollInterval &&= (clearInterval(c.pollInterval), void 0), c.unsubscribeBroadcast &&= (c.unsubscribeBroadcast(), void 0), c.unsubscribeFocus &&= (c.unsubscribeFocus(), void 0), c.unsubscribeOnline &&= (c.unsubscribeOnline(), void 0), c.unsubscribeSignal &&= (c.unsubscribeSignal(), void 0), c.cleanupBroadcastSetup &&= (c.cleanupBroadcastSetup(), void 0), c.cleanupFocusSetup &&= (c.cleanupFocusSetup(), void 0), c.cleanupOnlineSetup &&= (c.cleanupOnlineSetup(), void 0), c.isInitialized = !1, c.lastSessionRequest = 0);
		},
		triggerRefetch: u,
		broadcastSessionUpdate: d
	};
}
var xf, Sf, Cf = G((() => {
	df(), hf(), yf(), xf = () => Math.floor(Date.now() / 1e3), Sf = 5;
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/session-atom.mjs
function wf(e, t) {
	if (typeof window > "u") return;
	let n = e.get();
	n.data === null && t !== null && e.set({
		...n,
		data: t,
		error: null,
		isPending: !1
	});
}
function Tf(e) {
	return typeof e == "object" && e && "data" in e && "error" in e ? e : {
		data: e,
		error: null
	};
}
function Ef(e) {
	return !e || e.session === null && e.user === null ? null : e;
}
function Df(e, t) {
	return $d(e.data, t.data) && e.error === t.error && e.isPending === t.isPending && e.isRefetching === t.isRefetching && e.refetch === t.refetch;
}
function Of(e, t) {
	let n = /* @__PURE__ */ Nd(!1), r, i = 0, a = 0;
	n.listen(() => {
		a++, i = 0;
	});
	let o = (e) => u(e), s = rf({
		data: null,
		error: null,
		isPending: !0,
		isRefetching: !1,
		refetch: o
	});
	ef(s, Df);
	let c = async (t, n) => {
		let r = s.value;
		if (s.set({
			...r,
			isPending: r.data === null,
			isRefetching: !0,
			error: null,
			refetch: o
		}), t.aborted) return "aborted";
		try {
			let r = await e("/get-session", {
				method: "GET",
				query: n?.query,
				signal: t
			});
			if (t.aborted) return "aborted";
			let { data: i, error: a } = Tf(r), c = "fresh";
			if (i?.needsRefresh) try {
				let n = await e("/get-session", {
					method: "POST",
					body: {},
					signal: t
				});
				if (t.aborted) return "aborted";
				({data: i, error: a} = Tf(n));
			} catch {
				if (t.aborted) return "aborted";
				c = "stale";
			}
			if (a) {
				let e = s.value, t = a?.status === 401;
				return s.set({
					data: t ? null : e.data,
					error: a,
					isPending: !1,
					isRefetching: !1,
					refetch: o
				}), "failed";
			}
			let l = Ef(i), u = s.value, d = u.data != null && l != null && $d(u.data, l) ? u.data : l;
			return s.set({
				data: d,
				error: null,
				isPending: !1,
				isRefetching: !1,
				refetch: o
			}), c;
		} catch (e) {
			if (t.aborted) return "aborted";
			let n = s.value;
			return s.set({
				data: n.data,
				error: e,
				isPending: !1,
				isRefetching: !1,
				refetch: o
			}), "failed";
		}
	}, l = () => {
		let e = s.value.data?.session?.expiresAt, t = e instanceof Date ? e.getTime() : 1e400;
		return Math.min(Date.now() + Af, t);
	}, u = (e) => {
		i = 0, r?.cancel();
		let t = new AbortController(), n = {
			cancel: () => t.abort(),
			promise: Promise.resolve().then(() => t.signal.aborted ? "aborted" : c(t.signal, e)),
			revision: a
		};
		r = n;
		let o = (e) => {
			r === n && (r = void 0, e === "fresh" && n.revision === a && (i = l()));
		};
		return n.promise.then(o, () => o("failed")), n.promise.then(() => void 0);
	}, d = () => r?.revision === a ? r.promise.then(() => void 0) : Date.now() < i ? Promise.resolve() : u(), f = () => {};
	return Hd(s, () => {
		let e;
		kf() || (e = setTimeout(() => {
			d();
		}, 0));
		let r = bf({
			fetchSession: u,
			shouldPollSession: () => s.value.data != null,
			sessionSignal: n,
			options: t
		});
		return r.init(), f = r.broadcastSessionUpdate, () => {
			e && clearTimeout(e), r.cleanup();
		};
	}), {
		session: s,
		$sessionSignal: n,
		broadcastSessionUpdate: (e) => f(e)
	};
}
var kf, Af, jf = G((() => {
	tf(), of(), Cf(), Zd(), kf = () => typeof window > "u", Af = Vd;
}));
// ../../node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs
function Mf(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Nf(e, t, n = ".", r) {
	if (!Mf(t)) return Nf(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : Mf(a) && Mf(i[t]) ? Nf(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function Pf(e) {
	return (...t) => t.reduce((t, n) => Nf(t, n, "", e), {});
}
var Ff, If = G((() => {
	Ff = Pf();
}));
// ../../node_modules/.pnpm/@better-fetch+fetch@1.3.3/node_modules/@better-fetch/fetch/dist/index.js
function Lf(e) {
	if (typeof e == "number") return new gp({
		type: "linear",
		attempts: e,
		delay: 1e3
	});
	switch (e.type) {
		case "linear": return new gp(e);
		case "exponential": return new _p(e);
		default: throw Error("Invalid retry strategy");
	}
}
function Rf(e) {
	if (!e.startsWith("@")) return {
		method: void 0,
		path: e
	};
	let t = e.indexOf("/"), n = e.slice(1, t === -1 ? void 0 : t);
	return vp.includes(n) ? {
		method: n,
		path: t === -1 ? e : e.slice(t + 1)
	} : {
		method: void 0,
		path: e
	};
}
function zf(e) {
	let t = e.length;
	for (; t > 0 && e[t - 1] === "/";) t--;
	return e.slice(0, t);
}
function Bf(e, t) {
	let n = e.indexOf(t);
	return n === -1 ? [e, void 0] : [e.slice(0, n), e.slice(n + 1)];
}
function Vf(e, t) {
	let n = t.get(e);
	if (n === void 0) return Sp(e);
	if (xp(n)) throw TypeError("Path parameters cannot be reserved path segments");
	return encodeURIComponent(n);
}
function Hf(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (t) {
		if (Array.isArray(t)) {
			let r = e.split("/").filter((e) => e.startsWith(":"));
			for (let [e, i] of r.entries()) {
				let r = t[e];
				n.set(i, String(r));
			}
		} else for (let [e, r] of Object.entries(t)) n.set(`:${e}`, String(r));
	}
	return n;
}
function Uf(e, t) {
	let n = Hf(e, t);
	return e.split("/").map((e) => Vf(e, n)).join("/");
}
function Wf(e, t) {
	let n = new URLSearchParams(e);
	for (let [e, r] of Object.entries(t || {})) {
		if (r == null) continue;
		let t;
		if (typeof r == "string") t = r;
		else if (Array.isArray(r)) {
			for (let t of r) n.append(e, t);
			continue;
		} else t = JSON.stringify(r);
		n.set(e, t);
	}
	let r = n.toString();
	return r.length > 0 ? `?${r}`.replace(/\+/g, "%20") : "";
}
function Gf(e, t) {
	if (!t) return e;
	let n = `${zf(t)}/`;
	return e.startsWith(n) ? e.slice(n.length) : e;
}
function Kf(e, t, n, r) {
	let [i] = Bf(e, "#"), [a, o = ""] = Bf(i, "?"), s = t.replace(bp, ""), c = Wf(`${o}&${n ?? ""}`, r), l = `${zf(a)}/${s}${c}`;
	return yp.test(l) ? new URL(l) : l;
}
function qf(e, t) {
	let { baseURL: n, params: r, query: i } = t || {
		query: {},
		params: {},
		baseURL: ""
	}, { path: a } = Rf(e), o = a === e ? e : `/${a}`, s = o.match(yp)?.[0], [c, l] = Bf(s ? o.slice(s.length) : Gf(o, n), "?"), u = Uf(c, r);
	return Kf(s ?? n ?? "", u, l, i);
}
function Jf(e) {
	let t = e.headers.get("content-type"), n = /* @__PURE__ */ new Set([
		"image/svg",
		"application/xml",
		"application/xhtml",
		"application/html"
	]);
	if (!t) return "json";
	let r = t.split(";").shift() || "";
	return wp.test(r) ? "json" : n.has(r) || r.startsWith("text/") ? "text" : "blob";
}
function Yf(e) {
	try {
		return JSON.parse(e), !0;
	} catch {
		return !1;
	}
}
function Xf(e) {
	if (e === void 0) return !1;
	let t = typeof e;
	return t === "string" || t === "number" || t === "boolean" || t === null ? !0 : t === "object" ? Array.isArray(e) ? !0 : e.buffer ? !1 : e.constructor && e.constructor.name === "Object" || typeof e.toJSON == "function" : !1;
}
function Zf(e) {
	try {
		return JSON.parse(e);
	} catch {
		return e;
	}
}
function Qf(e) {
	return typeof e == "function";
}
function $f(e) {
	if (e?.customFetchImpl) return e.customFetchImpl;
	if (typeof globalThis < "u" && Qf(globalThis.fetch)) return globalThis.fetch;
	if (typeof window < "u" && Qf(window.fetch)) return window.fetch;
	throw Error("No fetch implementation found");
}
function ep(e) {
	return e ? [
		"POST",
		"PUT",
		"PATCH",
		"DELETE"
	].includes(e.toUpperCase()) : !1;
}
function tp(...e) {
	let t = {};
	for (let n of e) if (n) {
		if (n instanceof Headers) n.forEach((e, n) => {
			t[n] = e;
		});
		else {
			let e = Array.isArray(n) ? n : Object.entries(n);
			for (let [n, r] of e) r != null && (t[n] = r);
		}
	}
	return t;
}
async function np(e) {
	let t = new Headers(tp(e?.headers, await Cp(e)));
	if (!t.has("content-type")) {
		let n = rp(e?.body);
		n && t.set("content-type", n);
	}
	return t;
}
function rp(e) {
	return Xf(e) ? "application/json" : null;
}
function ip(e) {
	let t = e.get("content-type");
	return t ? t.split(";")[0].trim().toLowerCase() : null;
}
function ap(e, t) {
	let { body: n } = e;
	return n ? !Xf(n) || typeof n == "string" ? n : ip(t) === "application/x-www-form-urlencoded" ? new URLSearchParams(n).toString() : JSON.stringify(n) : null;
}
function op(e, t) {
	if (t?.method) return t.method.toUpperCase();
	let { method: n } = Rf(e);
	return n ? n.toUpperCase() : t?.body ? "POST" : "GET";
}
function sp(e, t) {
	let n;
	return !e?.signal && e?.timeout && (n = setTimeout(() => t?.abort(), e?.timeout)), {
		abortTimeout: n,
		clearTimeout: () => {
			n && clearTimeout(n);
		}
	};
}
async function cp(e, t) {
	let n = await e["~standard"].validate(t);
	if (n.issues) throw new Tp(n.issues);
	return n.value;
}
function lp(e) {
	"@babel/helpers - typeof";
	return lp = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, lp(e);
}
function up(e, t) {
	if (lp(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (lp(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function dp(e) {
	var t = up(e, "string");
	return lp(t) == "symbol" ? t : t + "";
}
function fp(e, t, n) {
	return (t = dp(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function pp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Y(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? pp(Object(n), !0).forEach(function(t) {
			fp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var mp, hp, gp, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op, kp = G((() => {
	mp = class extends Error {
		constructor(e, t, n) {
			super(t || e.toString(), { cause: n }), this.status = e, this.statusText = t, this.error = n, Error.captureStackTrace(this, this.constructor);
		}
	}, hp = async (e, t) => {
		let n = t || {}, r = {
			onRequest: [t?.onRequest],
			onResponse: [t?.onResponse],
			onSuccess: [t?.onSuccess],
			onError: [t?.onError],
			onRetry: [t?.onRetry]
		};
		if (!t || !t?.plugins) return {
			url: e,
			options: n,
			hooks: r
		};
		for (let i of t?.plugins || []) {
			if (i.init) {
				let t = await i.init?.call(i, e.toString(), n);
				n = t.options || n, e = t.url;
			}
			r.onRequest.push(i.hooks?.onRequest), r.onResponse.push(i.hooks?.onResponse), r.onSuccess.push(i.hooks?.onSuccess), r.onError.push(i.hooks?.onError), r.onRetry.push(i.hooks?.onRetry);
		}
		return {
			url: e,
			options: n,
			hooks: r
		};
	}, gp = class {
		constructor(e) {
			this.options = e;
		}
		shouldAttemptRetry(e, t) {
			return this.options.shouldRetry ? Promise.resolve(e < this.options.attempts && this.options.shouldRetry(t)) : Promise.resolve(e < this.options.attempts);
		}
		getDelay() {
			return this.options.delay;
		}
	}, _p = class {
		constructor(e) {
			this.options = e;
		}
		shouldAttemptRetry(e, t) {
			return this.options.shouldRetry ? Promise.resolve(e < this.options.attempts && this.options.shouldRetry(t)) : Promise.resolve(e < this.options.attempts);
		}
		getDelay(e) {
			return Math.min(this.options.maxDelay, this.options.baseDelay * 2 ** e);
		}
	}, vp = [
		"get",
		"post",
		"put",
		"patch",
		"delete"
	], yp = /^[a-z][a-z\d+.-]*:\/\/[^/?#]+/i, bp = /^\/+/, xp = (e) => e === "." || e === "..", Sp = (e) => e.split(":").map((e) => encodeURIComponent(e)).join(":"), Cp = async (e) => {
		let t = {}, n = async (e) => typeof e == "function" ? await e() : e;
		if (e?.auth) {
			if (e.auth.type === "Bearer") {
				let r = await n(e.auth.token);
				if (!r) return t;
				t.authorization = `Bearer ${r}`;
			} else if (e.auth.type === "Basic") {
				let [r, i] = await Promise.all([n(e.auth.username), n(e.auth.password)]);
				if (!r || !i) return t;
				t.authorization = `Basic ${btoa(`${r}:${i}`)}`;
			} else if (e.auth.type === "Custom") {
				let [r, i] = await Promise.all([n(e.auth.prefix), n(e.auth.value)]);
				if (!i) return t;
				t.authorization = `${r ?? ""} ${i}`;
			}
		}
		return t;
	}, wp = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i, Tp = class e extends Error {
		constructor(t, n) {
			super(n || JSON.stringify(t, null, 2)), this.issues = t, Object.setPrototypeOf(this, e.prototype);
		}
	}, Ep = async (e, t) => {
		var n;
		let { hooks: r, url: i, options: a } = await hp(e, t), o = $f(a), s = new AbortController(), c = a.signal ?? s.signal, l = qf(i, a), u = await np(a), d = ap(a, u), f = op(i, a), p = Y(Y({}, a), {}, {
			url: l,
			headers: u,
			body: d,
			method: f,
			signal: c
		});
		for (let e of r.onRequest) if (e) {
			let t = await e(p);
			typeof t == "object" && t && Object.assign(p, t);
		}
		("pipeTo" in p && typeof p.pipeTo == "function" || typeof (t == null || (n = t.body) == null ? void 0 : n.pipe) == "function") && ("duplex" in p || (p.duplex = "half"));
		let { clearTimeout: m } = sp(a, s), h = await o(p.url, p);
		m();
		let g = {
			response: h,
			request: p
		};
		for (let e of r.onResponse) if (e) {
			var _;
			let n = await e(Y(Y({}, g), {}, { response: t != null && (_ = t.hookOptions) != null && _.cloneResponse ? h.clone() : h }));
			n instanceof Response ? h = n : typeof n == "object" && n && (h = n.response);
		}
		if (h.ok) {
			if (p.method === "HEAD") return {
				data: "",
				error: null
			};
			let e = Jf(h), n = {
				data: null,
				response: h,
				request: p
			};
			if (e === "json" || e === "text") {
				let e = await h.text();
				n.data = await (p.jsonParser ?? Zf)(e);
			} else n.data = await h[e]();
			p?.output && p.output && !p.disableValidation && (n.data = await cp(p.output, n.data));
			for (let e of r.onSuccess) if (e) {
				var v;
				await e(Y(Y({}, n), {}, { response: t != null && (v = t.hookOptions) != null && v.cloneResponse ? h.clone() : h }));
			}
			return t?.throw ? n.data : {
				data: n.data,
				error: null
			};
		}
		let y = t?.jsonParser ?? Zf, b = await h.text(), x = Yf(b), S = x ? await y(b) : null, C = {
			response: h,
			responseText: b,
			request: p,
			error: Y(Y({}, S), {}, {
				status: h.status,
				statusText: h.statusText
			})
		};
		for (let e of r.onError) if (e) {
			var w;
			await e(Y(Y({}, C), {}, { response: t != null && (w = t.hookOptions) != null && w.cloneResponse ? h.clone() : h }));
		}
		if (t?.retry) {
			let n = Lf(t.retry), i = t.retryAttempt ?? 0;
			if (await n.shouldAttemptRetry(i, h)) {
				for (let e of r.onRetry) e && await e(g);
				let a = n.getDelay(i);
				return await new Promise((e) => setTimeout(e, a)), await Ep(e, Y(Y({}, t), {}, { retryAttempt: i + 1 }));
			}
		}
		if (t?.throw) throw new mp(h.status, h.statusText, x ? S : b);
		return {
			data: null,
			error: Y(Y({}, S), {}, {
				status: h.status,
				statusText: h.statusText
			})
		};
	}, Dp = (e) => ({
		id: "apply-schema",
		name: "Apply Schema",
		version: "1.0.0",
		async init(t, n) {
			var r;
			let i = Y(Y({}, n), e.query !== void 0 && { query: Y(Y({}, e.query), n?.query) }), a = ((r = e.plugins) == null || (r = r.find((e) => e.schema?.config ? t.startsWith(e.schema.config.baseURL || "") || t.startsWith(e.schema.config.prefix || "") : !1)) == null ? void 0 : r.schema) || e.schema;
			if (a) {
				let r = t;
				a.config?.prefix && r.startsWith(a.config.prefix) && (r = r.replace(a.config.prefix, ""), a.config.baseURL && (t = t.replace(a.config.prefix, a.config.baseURL))), a.config?.baseURL && r.startsWith(a.config.baseURL) && (r = r.replace(a.config.baseURL, "")), r.startsWith("/") && r.charAt(1) === "@" && (r = r.substring(1));
				let o = a.schema[r];
				if (o) {
					let { method: a, path: s } = Rf(r);
					a && (t = t.slice(0, t.length - r.length) + s);
					let c = n?.headers;
					if (o.headers && !n?.disableValidation) {
						let e = {};
						if (n?.headers) {
							if (n.headers instanceof Headers) n.headers.forEach((t, n) => {
								e[n.toLowerCase()] = t;
							});
							else if (typeof n.headers == "object") for (let [t, r] of Object.entries(n.headers)) r != null && (e[t.toLowerCase()] = r);
						}
						let t = await cp(o.headers, e), r = {};
						for (let [e, n] of Object.entries(t)) r[e.toLowerCase()] = n;
						c = r;
					}
					let l = o.method ?? a;
					if (i = Y(Y(Y(Y({}, i), l !== void 0 && { method: l }), o.output !== void 0 && { output: o.output }), c !== void 0 && { headers: c }), !n?.disableValidation) {
						if (o.query && (i.query = await cp(o.query, n?.query), i.query !== null && typeof i.query == "object")) {
							let t = Y({}, e.query);
							for (let e of Object.keys(t)) n?.query && Object.prototype.hasOwnProperty.call(n.query, e) && (t[e] = n.query[e]);
							i.query = Y(Y({}, t), i.query);
						}
						i = Y(Y({}, i), {}, {
							body: o.input ? await cp(o.input, n?.body) : n?.body,
							params: o.params ? await cp(o.params, n?.params) : n?.params
						});
					}
					return {
						url: t,
						options: i
					};
				}
			}
			return Y({ url: t }, (n !== void 0 || e.query !== void 0) && { options: i });
		}
	}), Op = (e) => {
		async function t(t, n) {
			let r = Y(Y(Y({}, e), n), {}, {
				headers: tp(e?.headers, n?.headers),
				plugins: [
					...e?.plugins || [],
					Dp(e || {}),
					...n?.plugins || []
				]
			});
			if (e?.catchAllError) try {
				return await Ep(t, r);
			} catch (e) {
				return {
					data: null,
					error: {
						status: 500,
						statusText: "Fetch Error",
						message: "Fetch related error. Captured by catchAllError option. See error property for more details.",
						error: e
					}
				};
			}
			return await Ep(t, r);
		}
		return t;
	};
})), Ap, jp, Mp, Np = G((() => {
	pd(), vd(), Ed(), jf(), If(), kp(), Ap = (e) => {
		if (typeof process > "u") return;
		let t = e ?? "/api/auth";
		if (process.env.NEXT_PUBLIC_AUTH_URL) return process.env.NEXT_PUBLIC_AUTH_URL;
		if (typeof window > "u") {
			if (process.env.NEXTAUTH_URL) try {
				return process.env.NEXTAUTH_URL;
			} catch {}
			if (process.env.VERCEL_URL) try {
				let e = process.env.VERCEL_URL.startsWith("http") ? "" : "https://";
				return `${new URL(`${e}${process.env.VERCEL_URL}`).origin}${t}`;
			} catch {}
		}
	}, jp = (e) => e === "/sign-out" || e === "/update-user" || e === "/update-session" || e === "/sign-up/email" || e === "/sign-in/email" || e === "/delete-user" || e === "/verify-email" || e === "/revoke-sessions" || e === "/revoke-session" || e === "/revoke-other-sessions" || e === "/change-email" || e === "/change-password", Mp = (e, t) => {
		let n = "credentials" in Request.prototype, r = ud(e?.baseURL, e?.basePath, void 0, t) ?? Ap(e?.basePath) ?? "/api/auth", i = e?.plugins?.flatMap((e) => e.fetchPlugins).filter((e) => e !== void 0) || [], a = {
			id: "lifecycle-hooks",
			name: "lifecycle-hooks",
			hooks: {
				onSuccess: e?.fetchOptions?.onSuccess,
				onError: e?.fetchOptions?.onError,
				onRequest: e?.fetchOptions?.onRequest,
				onResponse: e?.fetchOptions?.onResponse
			}
		}, { onSuccess: o, onError: s, onRequest: c, onResponse: l, ...u } = e?.fetchOptions || {}, d = Op({
			baseURL: r,
			...n ? { credentials: "include" } : {},
			method: "GET",
			jsonParser(e) {
				return e ? Sd(e, { strict: !1 }) : null;
			},
			customFetchImpl: fetch,
			...u,
			plugins: [
				a,
				...u.plugins || [],
				...e?.disableDefaultFetchPlugins ? [] : [_d],
				...i
			]
		}), { $sessionSignal: f, session: p, broadcastSessionUpdate: m } = Of(d, e), h = !1, g = (e) => {
			h || e === null || (h = !0, wf(p, e));
		}, _ = e?.plugins || [], v = {}, y = {
			$sessionSignal: f,
			session: p
		}, b = {
			"/sign-out": "POST",
			"/revoke-sessions": "POST",
			"/revoke-other-sessions": "POST",
			"/delete-user": "POST"
		}, x = [{
			signal: "$sessionSignal",
			matcher: jp,
			callback(e) {
				e === "/sign-out" ? m("signout") : (e === "/update-user" || e === "/update-session") && m("updateUser");
			}
		}];
		for (let e of _) e.getAtoms && Object.assign(y, e.getAtoms?.(d)), e.pathMethods && Object.assign(b, e.pathMethods), e.atomListeners && x.push(...e.atomListeners);
		let S = {
			notify: (e) => {
				y[e].set(!y[e].get());
			},
			listen: (e, t) => {
				y[e].subscribe(t);
			},
			atoms: y
		};
		for (let t of _) t.getActions && (v = Ff(t.getActions?.(d, S, e) ?? {}, v));
		return {
			get baseURL() {
				return r;
			},
			pluginsActions: v,
			pluginsAtoms: y,
			pluginPathMethods: b,
			atomListeners: x,
			hydrateSession: g,
			$sessionSignal: f,
			$fetch: d,
			$store: S
		};
	};
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/utils/is-atom.mjs
function Pp(e) {
	return typeof e == "object" && !!e && "get" in e && typeof e.get == "function" && "lc" in e && typeof e.lc == "number";
}
// ../../node_modules/.pnpm/@better-auth+core@1.7.32_@better-auth+utils@0.5.3_@better-fetch+fetch@1.3.3_better-call_2bda009d01a1320b1408b98767599aa7/node_modules/@better-auth/core/dist/utils/string.mjs
function Fp(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
function Ip(e) {
	return e.replace(zp, "").match(Rp) ?? [];
}
function Lp(e) {
	return Ip(e).map((e) => e.toLowerCase()).join("-");
}
var Rp, zp, Bp = G((() => {
	Rp = /[\p{Ll}\d]+|\p{Lu}+(?!\p{Ll})|\p{Lu}[\p{Ll}\d]+|\p{Lo}+/gu, zp = /['\u2019]/g;
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/proxy.mjs
function Vp(e, t, n, r, i) {
	function a(o = []) {
		return new Proxy(function() {}, {
			get(t, n) {
				if (typeof n != "string" || n === "then" || n === "catch" || n === "finally") return;
				let r = [...o, n], i = e;
				for (let e of r) if (i && typeof i == "object" && e in i) i = i[e];
				else {
					i = void 0;
					break;
				}
				return typeof i == "function" || Pp(i) ? i : a(r);
			},
			apply: async (e, a, s) => {
				let c = "/" + o.map(Lp).join("/"), l = s[0] || {}, u = s[1] || {}, { query: d, fetchOptions: f, ...p } = l, m = {
					...u,
					...f
				}, h = n[c] || m.method || (Object.keys(p).length > 0 ? "POST" : "GET");
				return await t(c, {
					...m,
					body: ep(h) ? {
						...p,
						...m?.body || {}
					} : void 0,
					query: d || m?.query,
					method: h,
					async onSuccess(e) {
						if (await m?.onSuccess?.(e), !i || m.disableSignal) return;
						let t = i.filter((e) => e.matcher(c));
						if (!t.length) return;
						let n = /* @__PURE__ */ new Set();
						for (let e of t) {
							let t = r[e.signal];
							if (!t || n.has(e.signal)) continue;
							n.add(e.signal);
							let i = t.get();
							setTimeout(() => {
								t.set(!i);
							}, 10), e.callback?.(c);
						}
					}
				});
			}
		});
	}
	return a();
}
var Hp = G((() => {
	Bp(), kp();
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/react/react-store.mjs
function Up(e, t = {}) {
	let n = g(e.get()), { keys: r, deps: i = [e, r] } = t, a = c((t) => {
		let i = (e) => {
			n.current !== e && (n.current = e, t());
		};
		return i(e.value), r?.length ? Yd(e, r, i) : e.listen(i);
	}, i), o = () => n.current;
	return v(a, o, nf(e) ? () => e.init : o);
}
var Wp = G((() => {
	of(), Zd();
}));
// ../../node_modules/.pnpm/better-auth@1.7.32_@types+react@19.3.0_@vitest+browser-preview@5.1.2_@vitest+ui@5.1.2_@_891fc71be09e171f5a78141e8577abea/node_modules/better-auth/dist/client/react/index.mjs
function Gp(e) {
	return `use${Fp(e)}`;
}
function Kp(e) {
	let { pluginPathMethods: t, pluginsActions: n, pluginsAtoms: r, hydrateSession: i, $fetch: a, $store: o, atomListeners: s } = Mp(e), c = {};
	for (let [e, t] of Object.entries(r)) c[Gp(e)] = () => Up(t);
	return Vp({
		...n,
		...c,
		hydrateSession: i,
		$fetch: a,
		$store: o
	}, a, t, r, s);
}
var qp = G((() => {
	Np(), Hp(), Wp(), Bp();
}));
// src/desktopAuth.ts
function Jp(e) {
	return Kp({
		baseURL: new URL("/fide/api/auth/t3", e).href,
		fetchOptions: {
			credentials: "include",
			headers: { "X-Fide-Client": "t3-desktop" }
		}
	});
}
function Yp(e, t) {
	let n;
	function r() {
		let i = e - Date.now();
		n = setTimeout(() => {
			Date.now() < e ? r() : t();
		}, Math.min(0x7fffffff, Math.max(0, i)));
	}
	return r(), () => clearTimeout(n);
}
var Xp = G((() => {
	qp();
}));
// src/fideConfig.ts
function Zp(e) {
	let t = e?.trim();
	if (!t || !URL.canParse(t)) return null;
	let n = new URL(t);
	return n.protocol === "https:" ? n.origin : null;
}
var Qp, $p, em = G((() => {
	Qp = Zp("https://fide.work"), $p = Zp("https://tremendous-dalmatian-66.convex.cloud");
}));
// src/fideClients.ts
function tm() {
	if (om !== void 0) return om;
	if (!Qp) return om = null, null;
	try {
		om = Jp(Qp);
	} catch (e) {
		N("react.error_boundary", e), om = null;
	}
	return om;
}
function nm() {
	if (sm !== void 0) return sm;
	if (!$p) return sm = null, null;
	try {
		sm = new bu($p);
	} catch (e) {
		N("react.error_boundary", e), sm = null;
	}
	return sm;
}
function rm() {
	if (!sm) throw Error("Fide runtime has not initialized Convex.");
	return sm;
}
function im() {
	let e = tm();
	if (!e) throw Error("Fide auth client is not initialized.");
	return e.useSession();
}
function am() {
	cm++;
	let e = !1;
	return () => {
		e || (e = !0, cm--, queueMicrotask(() => {
			if (cm) return;
			let e = sm;
			sm = void 0, om = void 0, e?.close().catch((e) => N("react.error_boundary", e));
		}));
	};
}
var om, sm, cm, lm = G((() => {
	Vu(), Xp(), em(), cm = 0;
}));
// src/WorkspaceLayout.tsx
function um({ children: e, ...t }) {
	return /* @__PURE__ */ L(F, {
		touchTarget: "padded",
		...t,
		children: /* @__PURE__ */ L("span", {
			className: "text-info",
			children: e
		})
	});
}
function dm({ title: e, headerAction: t, children: n }) {
	return /* @__PURE__ */ R("section", {
		className: "wrap-anywhere",
		children: [/* @__PURE__ */ R("div", {
			className: "flex min-h-8 items-center justify-between gap-3 border-b border-foreground/8 pb-4",
			children: [/* @__PURE__ */ L("h2", {
				className: "text-xl font-semibold tracking-tight",
				children: e
			}), t]
		}), /* @__PURE__ */ L("div", {
			className: "divide-y divide-foreground/8",
			children: n
		})]
	});
}
function fm({ title: e, description: t, error: n, control: r }) {
	return /* @__PURE__ */ R("div", {
		className: "@container/row py-5 text-sm",
		children: [/* @__PURE__ */ R("div", {
			className: "grid items-center gap-2 @min-[30rem]/row:grid-cols-[32%_minmax(0,1fr)] @min-[30rem]/row:gap-5",
			children: [/* @__PURE__ */ R("div", {
				className: "min-w-0 space-y-1",
				children: [/* @__PURE__ */ L("h3", {
					className: "font-medium",
					children: e
				}), t ? /* @__PURE__ */ L("p", {
					className: "text-xs leading-normal text-muted-foreground",
					children: t
				}) : null]
			}), r ? /* @__PURE__ */ L("div", {
				className: "min-w-0",
				children: r
			}) : null]
		}), n ? /* @__PURE__ */ L("p", {
			role: "alert",
			className: "pt-2 text-xs text-destructive",
			children: n
		}) : null]
	});
}
var pm = G((() => {}));
// src/runtimeState.ts
function mm(e) {
	let t = z.make(e).pipe(z.keepAlive);
	return {
		useValue() {
			return se(t);
		},
		usePublish(n) {
			m(() => {
				ce.set(t, n);
			}, [n]), m(() => () => {
				ce.set(t, e);
			}, []);
		}
	};
}
var hm = G((() => {}));
// src/useFide.ts
function gm() {
	let e = ym.useValue();
	return s(vm) ?? e;
}
var _m, vm, ym, bm, xm = G((() => {
	hm(), _m = {
		configured: !1,
		convexConfigured: !1,
		origin: null,
		auth: null,
		session: {
			id: null,
			user: null,
			isPending: !1,
			error: null,
			refetch: async () => void 0
		},
		isAuthenticated: !1,
		isAuthLoading: !1,
		workspaces: void 0,
		workspace: null,
		selectWorkspace: () => {},
		createWorkspace: async () => {
			throw Error("Fide is not configured.");
		},
		signOut: async () => ({})
	}, vm = r(null), ym = mm(_m), bm = ym.usePublish;
}));
// src/accountPage.ts
function Sm(e, t, n, r) {
	switch (e) {
		case "details":
		case "members":
		case "tools": return {
			fide: !0,
			key: JSON.stringify([
				e,
				t,
				n
			])
		};
		case "account":
		case "create":
		case "join": return {
			fide: !0,
			key: JSON.stringify([e, t])
		};
		default: return {
			fide: !1,
			key: JSON.stringify([e, r])
		};
	}
}
var Cm = /* @__PURE__ */ ei({ default: () => wm });
function wm({ onManage: e }) {
	let { isLoaded: t, isSignedIn: n, signOut: r } = Nn(), i = Fn(), { openAuthPrompt: a } = In();
	async function o() {
		try {
			await r();
		} catch {
			U.add({
				type: "error",
				title: "Could not sign out of T3 Code. Try again."
			});
		}
	}
	return n && !i ? /* @__PURE__ */ L(C0, {
		account: "T3 Code",
		onManage: e,
		onSignOut: o
	}) : /* @__PURE__ */ R(C, {
		disabled: !t && !i,
		onClick: a,
		children: [L(i ? ho : Va, {}), i ? "Retry T3 Connect" : t ? "Sign in to T3 Connect" : "Loading…"]
	});
}
var Tm = G((() => {
	J(), T0();
}));
// src/ClerkProfile.tsx
function Em(e, t) {
	return {
		appearance: Om,
		routing: "path",
		path: window.location.pathname,
		customPages: [
			...e ? ["security", "account"] : ["account", "security"],
			"billing",
			"apiKeys"
		].map((e) => ({ label: e })),
		getContainer: t
	};
}
function Dm({ security: e = !1 }) {
	let t = Pn(), n = g(null), r = g(null), [i, a] = _(!1);
	return d(() => {
		let i = r.current;
		if (!i) return;
		t.mountUserProfile(i, Em(e, () => n.current));
		let o = window.setTimeout(() => a(!0), 1e4);
		return () => {
			window.clearTimeout(o), a(!1), t.unmountUserProfile(i);
		};
	}, [t, e]), /* @__PURE__ */ R("div", {
		ref: n,
		className: "relative",
		children: [/* @__PURE__ */ L("div", { ref: r }), /* @__PURE__ */ L("div", {
			className: "hidden [div:empty+&]:block",
			children: i ? /* @__PURE__ */ R("div", {
				role: "alert",
				className: "flex flex-col items-start gap-3",
				children: [/* @__PURE__ */ L("p", { children: "Could not load your T3 account settings. Check your connection, then reload." }), /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					onClick: () => window.location.reload(),
					children: "Reload T3 Code"
				})]
			}) : /* @__PURE__ */ L("p", {
				role: "status",
				children: "Loading…"
			})
		})]
	});
}
var Om, km = G((() => {
	Om = { elements: {
		rootBox: "w-full!",
		cardBox: "h-auto! w-full! max-w-none! overflow-visible! rounded-none! border-0! bg-transparent! shadow-none! backdrop-filter-none!",
		navbar: "hidden!",
		navbarMobileMenuRow: "hidden!",
		scrollBox: "m-0! overflow-visible! rounded-none! border-0! bg-transparent!",
		pageScrollBox: "overflow-visible!",
		profilePageContent: "p-0!",
		footer: "hidden!"
	} };
})), Am = /* @__PURE__ */ ei({ default: () => jm });
function jm({ children: e }) {
	let { isLoaded: t, isSignedIn: n, userId: r } = Nn(), i = Fn(), { openAuthPrompt: a } = In(), o = Gt();
	return e({
		userId: r,
		failed: i,
		loading: !t && !i,
		signIn: a,
		pages: n ? [
			{
				id: "t3-profile",
				label: "Profile",
				icon: /* @__PURE__ */ L($i, {}),
				content: /* @__PURE__ */ L(Dm, {})
			},
			{
				id: "t3-security",
				label: "Security",
				icon: /* @__PURE__ */ L(Ao, {}),
				content: /* @__PURE__ */ L(Dm, { security: !0 })
			},
			...Ln.map((e) => ({
				id: e.url,
				label: o(e.label),
				icon: e.icon,
				content: e.content
			}))
		] : []
	});
}
var Mm = G((() => {
	J(), km();
}));
// src/gateway/gatewayAppIcon.logic.ts
function Nm(e) {
	return /^data:image\/(?:svg\+xml|png|webp|jpeg)[;,]/u.test(e) ? !0 : URL.canParse(e) ? new URL(e).protocol === "https:" : !1;
}
function Pm(e) {
	let t = e.filter((e) => Nm(e.src)), n = (e) => (t.find((t) => t.theme === e) ?? t.find((e) => e.theme === void 0) ?? t[0])?.src, r = n("light"), i = n("dark");
	return r === void 0 || i === void 0 ? null : {
		kind: "image",
		light: r,
		dark: i
	};
}
function Fm(e) {
	return e.copiedFrom?.name === Bm;
}
function Im(e) {
	return new Map(e.filter((e) => e.icons.length > 0).map((e) => [e.package, e.icons]));
}
function Lm(e, t) {
	if (Fm(e)) return { kind: "fide" };
	let n = Pm(e.requirements.icons ?? []);
	if (n !== null) return n;
	let r = e.copiedFrom?.name, i = r === void 0 ? void 0 : t.get(r);
	return (i === void 0 ? null : Pm(i)) ?? zm;
}
function Rm(e) {
	return e.package === "executor" ? { kind: "fide" } : Pm(e.icons) ?? zm;
}
var zm, Bm, Vm = G((() => {
	zm = { kind: "generic" }, Bm = "executor";
})), Hm, Um, Wm, Gm, Km, qm, Jm, Ym, Xm, Zm, Qm, $m, eh, th, nh, rh, ih, ah, oh, sh, ch, lh, uh, dh, fh, ph, mh, hh, gh, _h, vh, yh, bh, xh, Sh, Ch, wh, Th, Eh, Dh, Oh, kh, Ah, jh, Mh, Nh, Ph, Fh, Ih, Lh, Rh, zh, Bh, Vh, Hh, Uh, Wh, Gh, Kh, qh, Jh, Yh, Xh, Zh = G((() => {
	Hm = V.Record(V.String, V.Unknown), Um = V.Literals(["app", "user"]), Wm = 80, Gm = 240, Km = 1e4, qm = 1e3, Jm = V.Struct({
		kind: V.Literal("groups"),
		groups: V.Array(V.NonEmptyString).check(V.isMaxLength(qm), V.isUnique())
	}), Ym = V.NonEmptyString, Xm = V.Struct({
		name: V.String.check(V.isMinLength(1), V.isMaxLength(Wm), V.isTrimmed()),
		description: V.String.check(V.isMaxLength(Gm)),
		memberIds: V.Array(Ym).check(V.isMaxLength(Km), V.isUnique())
	}), Zm = V.Struct({
		id: V.NonEmptyString,
		revision: V.NonEmptyString,
		...Xm.fields
	}), Qm = V.Struct({
		id: Ym,
		userId: V.NonEmptyString,
		name: V.String,
		email: V.String,
		image: V.NullOr(V.String)
	}), $m = V.Struct({
		groups: V.Array(Zm),
		members: V.Array(Qm),
		canManage: V.Boolean
	}), eh = V.Union([
		V.Struct({ kind: V.Literal("private") }),
		V.Struct({ kind: V.Literal("everyone") }),
		Jm
	]), th = V.Struct({
		app: V.NonEmptyString,
		creator: V.NullOr(V.NonEmptyString),
		audience: eh,
		revision: V.NonEmptyString,
		canManage: V.Boolean,
		canUse: V.Boolean
	}), nh = V.Union([V.Struct({
		type: V.Literal("secrets"),
		label: V.String,
		guide: V.optionalKey(V.String),
		fields: Hm
	}), V.Struct({
		type: V.Literal("oauth2"),
		label: V.optionalKey(V.String),
		grant: V.optionalKey(V.Literals(["authorization_code", "client_credentials"])),
		clientGuide: V.optionalKey(V.String)
	})]), rh = V.Struct({
		name: V.NonEmptyString,
		auth: V.Record(V.NonEmptyString, nh),
		hosts: V.optionalKey(V.Array(V.String))
	}), ih = V.Struct({
		id: V.NonEmptyString,
		definition: rh
	}), ah = V.Struct({
		scope: V.optionalKey(Um),
		provider: V.NonEmptyString,
		definition: rh,
		cardinality: V.Literals(["one", "many"]),
		health: V.optionalKey(V.Literal(!0))
	}), oh = V.Struct({
		src: V.NonEmptyString,
		mimeType: V.optionalKey(V.String),
		theme: V.optionalKey(V.Literals(["light", "dark"]))
	}), sh = V.Struct({
		accounts: V.Record(V.NonEmptyString, ah),
		icons: V.optionalKey(V.Array(oh))
	}), ch = V.Struct({
		name: V.NonEmptyString,
		scope: Um,
		provider: V.NonEmptyString,
		definition: rh,
		profile: V.Boolean
	}), lh = V.Struct({
		declared: V.Array(ch),
		url: V.NullOr(V.String)
	}), uh = V.Struct({
		reference: V.NonEmptyString,
		name: V.NonEmptyString,
		commit: V.NullOr(V.String)
	}), dh = V.Struct({
		id: V.NonEmptyString,
		slug: V.NonEmptyString,
		code: V.NonEmptyString,
		repository: V.NullOr(V.NonEmptyString),
		owner: V.NonEmptyString,
		name: V.NonEmptyString,
		activeVersion: V.NullOr(V.NonEmptyString),
		copiedFrom: V.NullOr(uh),
		requirements: sh,
		accounts: V.optionalKey(lh),
		hostDeployment: V.optionalKey(V.String),
		createdAt: V.NonEmptyString
	}), fh = V.Struct({
		...dh.fields,
		warnings: V.optionalKey(V.Array(V.Struct({
			code: V.String,
			message: V.String
		})))
	}), ph = V.Struct({
		id: V.NonEmptyString,
		provider: V.NonEmptyString,
		method: V.NonEmptyString,
		label: V.String,
		description: V.NullOr(V.String),
		owner: V.NonEmptyString,
		createdAt: V.NonEmptyString
	}), mh = V.Literals([
		"healthy",
		"credentials_rejected",
		"forbidden",
		"upstream_unavailable",
		"check_failed"
	]), hh = V.Struct({
		externalId: V.optionalKey(V.NonEmptyString),
		displayName: V.optionalKey(V.NonEmptyString),
		username: V.optionalKey(V.NonEmptyString),
		email: V.optionalKey(V.NonEmptyString),
		avatarUrl: V.optionalKey(V.NonEmptyString),
		profileUrl: V.optionalKey(V.NonEmptyString)
	}), gh = V.Struct({
		app: V.NonEmptyString,
		checkable: V.Boolean,
		check: V.NullOr(V.Struct({
			status: mh,
			checkedAt: V.NonEmptyString,
			current: V.Boolean,
			message: V.optionalKey(V.String)
		}))
	}), _h = V.Struct({
		account: V.NonEmptyString,
		info: V.NullOr(hh),
		infoCheckedAt: V.NullOr(V.NonEmptyString),
		apps: V.Array(gh)
	}), vh = V.Struct({
		requirement: V.String,
		account: V.NonEmptyString,
		provider: V.NonEmptyString,
		label: V.String
	}), yh = V.Struct({
		app: dh,
		access: th,
		linkedAccounts: V.Array(V.NonEmptyString),
		appLinks: V.Array(vh)
	}), bh = V.Struct({
		account: ph,
		provider: ih,
		health: V.optionalKey(_h)
	}), xh = V.Struct({
		pendingApp: V.Boolean,
		apps: V.Array(yh),
		accounts: V.Array(bh)
	}), Sh = V.Struct({
		method: V.NonEmptyString,
		kind: V.Literals(["secrets", "oauth2"]),
		label: V.optionalKey(V.String)
	}), Ch = V.Struct({
		id: V.NonEmptyString,
		package: V.NonEmptyString,
		name: V.NonEmptyString,
		description: V.String,
		auth: V.Array(Sh),
		category: V.optionalKey(V.String),
		icons: V.Array(oh)
	}), wh = V.Struct({
		account: ph,
		provider: ih,
		apps: V.Array(dh),
		health: _h,
		revocation: V.Literals(["automatic", "manual"]),
		canManage: V.Boolean
	}), Th = V.Union([V.Struct({
		state: V.Literal("saved"),
		reconnectAt: V.NullOr(V.NonEmptyString)
	}), V.Struct({ state: V.Literals(["reconnect", "unavailable"]) })]), Eh = V.Struct({
		requirement: V.NonEmptyString,
		account: ph,
		createdAt: V.NonEmptyString,
		signIn: Th,
		health: V.optionalKey(_h),
		check: V.optionalKey(V.Struct({
			kind: V.String,
			message: V.NullOr(V.String)
		}))
	}), Dh = V.Struct({
		account: ph,
		linked: V.Boolean
	}), Oh = V.Struct({
		requirement: V.NonEmptyString,
		scope: Um,
		provider: V.NonEmptyString,
		cardinality: V.Literals(["one", "many"]),
		accounts: V.Array(Dh)
	}), kh = V.Struct({
		kind: V.Literals([
			"rate_limited",
			"unavailable",
			"rejected",
			"unverified"
		]),
		message: V.String
	}), Ah = V.Union([
		V.Struct({
			status: V.Literals(["pending", "expired"]),
			failure: V.optionalKey(V.Struct({
				at: V.NonEmptyString,
				error: V.Unknown
			}))
		}),
		V.Struct({ status: V.Literal("cancelled") }),
		V.Struct({
			status: V.Literal("completed"),
			account: ph,
			check: V.optionalKey(kh)
		})
	]), jh = V.Struct({
		app: V.NonEmptyString,
		requirement: V.NonEmptyString,
		name: V.NonEmptyString,
		format: V.optionalKey(V.Literal("new"))
	}), Mh = V.Struct({
		id: V.NonEmptyString,
		owner: V.NonEmptyString,
		provider: ih,
		reconnectAccount: V.NullOr(ph),
		target: jh,
		createdAt: V.NonEmptyString,
		expiresAt: V.NonEmptyString,
		state: Ah,
		url: V.NonEmptyString,
		redirectUri: V.NonEmptyString
	}), Nh = V.Struct({
		...Mh.fields,
		checkable: V.Boolean
	}), Ph = V.Struct({
		grant: V.Literals(["authorization_code", "client_credentials"]),
		mode: V.Literals(["automatic", "client-required"]),
		clients: V.Array(V.Struct({
			id: V.NonEmptyString,
			clientId: V.NonEmptyString
		}))
	}), Fh = V.Union([V.Struct({
		status: V.Literal("redirect"),
		authorizationUrl: V.NonEmptyString,
		expiresAt: V.NonEmptyString,
		redirectUri: V.NonEmptyString,
		ownClientUnavailable: V.optionalKey(V.Literals(["registration_refused", "limit_reached"]))
	}), V.Struct({
		status: V.Literal("completed"),
		account: ph
	})]), Ih = V.Struct({
		app: V.NonEmptyString,
		version: V.NonEmptyString,
		name: V.NonEmptyString,
		description: V.String,
		router: V.optionalKey(V.NonEmptyString),
		tags: V.optionalKey(V.Array(V.NonEmptyString)),
		readOnly: V.optionalKey(V.Boolean),
		annotations: V.optionalKey(V.Struct({
			title: V.optionalKey(V.String),
			readOnlyHint: V.optionalKey(V.Boolean),
			destructiveHint: V.optionalKey(V.Boolean)
		})),
		kindConfirmed: V.optionalKey(V.Boolean),
		title: V.optionalKey(V.String)
	}), Lh = V.Record(V.NonEmptyString, V.Array(V.NonEmptyString)), Rh = V.Struct({
		accounts: V.Struct({
			app: Lh,
			user: V.optionalKey(Lh)
		}),
		version: V.NonEmptyString,
		items: V.Array(Ih),
		routers: V.Array(V.Struct({
			path: V.String,
			title: V.optionalKey(V.String),
			description: V.optionalKey(V.String)
		}))
	}), zh = V.Literals([
		"optimized",
		"per-app",
		"all-tools",
		"legacy"
	]), Bh = V.Union([
		V.Struct({ kind: V.Literal("all") }),
		V.Struct({ kind: V.Literal("readOnly") }),
		V.Struct({
			kind: V.Literal("selected"),
			names: V.Array(V.NonEmptyString)
		})
	]), Vh = V.Union([V.Struct({ kind: V.Literal("all") }), V.Struct({
		kind: V.Literal("selected"),
		names: V.Array(V.NonEmptyString)
	})]), Hh = V.Union([V.Struct({ kind: V.Literal("app") }), V.Struct({
		kind: V.Literal("account"),
		id: V.NonEmptyString
	})]), Uh = V.Struct({
		app: V.NonEmptyString,
		runsAs: V.NonEmptyArray(Hh),
		tools: Bh,
		events: V.optionalKey(Vh)
	}), Wh = V.Struct({ apps: V.Array(Uh) }), Gh = V.Struct({
		id: V.NonEmptyString,
		name: V.NonEmptyString,
		policy: Wh,
		toolMode: V.optionalKey(zh),
		createdAt: V.NonEmptyString,
		updatedAt: V.NonEmptyString,
		url: V.NonEmptyString
	}), Kh = V.Union([
		V.Struct({ kind: V.Literal("all") }),
		V.Struct({
			kind: V.Literal("tools"),
			apps: V.Number
		}),
		V.Struct({
			kind: V.Literal("connection"),
			connection: V.NonEmptyString,
			name: V.NonEmptyString
		}),
		V.Struct({ kind: V.Literal("api") }),
		V.Struct({ kind: V.Literal("desktop") })
	]), qh = V.Struct({
		id: V.NonEmptyString,
		name: V.NullOr(V.String),
		icon: V.NullOr(V.String),
		connectedAt: V.NonEmptyString,
		lastActiveAt: V.NullOr(V.NonEmptyString),
		access: Kh,
		environment: V.optionalKey(V.Struct({
			id: V.NonEmptyString,
			label: V.NonEmptyString
		})),
		mode: V.optionalKey(V.Literals([
			"model",
			"native",
			"browser",
			"automatic"
		])),
		toolMode: V.optionalKey(zh)
	}), Jh = V.Struct({ app: V.NonEmptyString }), Yh = V.Struct({ account: V.NonEmptyString }), Xh = V.Struct({
		requirement: V.NonEmptyString,
		account: V.NonEmptyString
	});
}));
// src/gateway/gatewayApps.logic.ts
function Qh(e) {
	return e.kind === "api_error" && e.description ? e.title ? `${e.title}: ${e.description}` : e.description : e.message;
}
function $h(e, t) {
	if (!e || !t) return null;
	let n = t.find((t) => t.userId === e);
	if (!n) return null;
	let r = n.name.trim();
	if (r.length > 0) return r;
	let i = n.email.trim();
	return i.length > 0 ? i : null;
}
function eg(e) {
	if (!e || e.creatorUserId === void 0) return "Only me";
	if (e.creatorUserId === null) return "Only creator";
	if (e.currentUserId && e.creatorUserId === e.currentUserId) return "Only me";
	let t = $h(e.creatorUserId, e.members);
	return t === null ? e.currentUserId ? "Only creator" : "Only me" : `Only ${t}`;
}
function tg(e, t) {
	switch (e) {
		case "private": return eg(t);
		case "everyone": return "Everyone";
		case "groups": return "Selected groups";
	}
}
function ng(e) {
	return Og.find((t) => t.kind === e)?.kind ?? null;
}
function rg(e, t, n) {
	switch (e.kind) {
		case "private": return eg(n);
		case "everyone": return "Everyone";
		case "groups": {
			let n = new Map(t.map((e) => [e.id, e.name])), r = e.groups.flatMap((e) => n.get(e) ?? []), i = e.groups.length - r.length;
			if (e.groups.length === 0) return "No groups";
			if (r.length === 0) return i === 1 ? "1 group" : `${i} groups`;
			let a = i === 0 ? "" : i === 1 ? " and 1 other group" : ` and ${i} other groups`;
			return `Groups: ${r.join(", ")}${a}`;
		}
	}
}
function ig(e) {
	if (e.selectedGroupIds.length === 0) return null;
	let t = new Map(e.groups.map((e) => [e.id, e])), n = /* @__PURE__ */ new Set();
	for (let r of e.selectedGroupIds) {
		let e = t.get(r);
		if (e === void 0) return null;
		for (let t of e.memberIds) n.add(t);
	}
	let r = new Map(e.members.map((e) => [e.userId, e])), i = e.currentUserId ? r.get(e.currentUserId) : void 0, a = e.baseCanUse && i !== void 0 && !n.has(i.id), o = !1, s = null;
	if (e.creatorUserId && e.creatorUserId !== e.currentUserId) {
		let i = r.get(e.creatorUserId);
		i !== void 0 && !n.has(i.id) && (e.baseAudience.kind === "private" || e.baseAudience.kind === "everyone" || e.baseAudience.groups.some((e) => t.get(e)?.memberIds.includes(i.id))) && (o = !0, s = i.name.trim() || i.email.trim() || "The app's creator");
	}
	return a && o && s !== null ? `You and ${s} are not in the selected groups and will lose access to this app.` : a ? "You are not in the selected groups and will lose access to this app." : o && s !== null ? `${s} (the app's creator) is not in the selected groups and will lose access to this app.` : null;
}
function ag(e) {
	return e.kind === "groups" ? e.groups : [];
}
function og(e) {
	if (e.latest.kind !== "groups") return [...new Set(e.selected)];
	let t = new Set(e.base), n = new Set(e.selected), r = e.latest.groups.filter((e) => n.has(e) || !t.has(e)), i = [...n].filter((e) => !t.has(e));
	return [.../* @__PURE__ */ new Set([...r, ...i])];
}
function sg(e) {
	let t = new Set(e.groups.map((e) => e.id)), n = new Set(ag(e.saved)), r = e.selected.filter((e) => !t.has(e)), i = (t) => !e.seesAllGroups && n.has(t);
	return {
		unavailable: r.filter((e) => !i(e)),
		hidden: r.filter(i)
	};
}
function cg(e, t, n) {
	return {
		appId: e,
		baseRevision: t.revision,
		baseAudience: t.audience,
		selected: n,
		error: null
	};
}
function lg(e, t) {
	return sg({
		selected: e.selected,
		groups: t.groups,
		saved: e.baseAudience,
		seesAllGroups: t.canManage
	});
}
function ug(e, t, n) {
	let r = cg(e.appId, t, og({
		base: ag(e.baseAudience),
		selected: e.selected,
		latest: t.audience
	})), i = new Set(lg(r, n).unavailable);
	return {
		editor: {
			...r,
			selected: r.selected.filter((e) => !i.has(e))
		},
		message: dg({
			accessChanged: t.revision !== e.baseRevision,
			removed: i.size
		})
	};
}
function dg(e) {
	let t = [];
	return e.accessChanged && t.push("Access for this app changed while you were editing. Your edits were applied to the current access."), e.removed > 0 && t.push(e.removed === 1 ? "1 selected group no longer exists or you are no longer in it, so it was removed from your selection." : `${e.removed} selected groups no longer exist or you are no longer in them, so they were removed from your selection.`), t.length === 0 ? null : [...t, "Review the groups and save again."].join(" ");
}
function fg(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? [...r, t] : r;
}
function pg(e, t) {
	let n = new Set(t);
	return new Set(e).size === n.size && e.every((e) => n.has(e));
}
function mg(e, t) {
	if (e === "groups") {
		let n = [...new Set(t)];
		return n.length === 0 ? {
			ok: !1,
			message: "Select at least one group."
		} : n.length > 1e3 ? {
			ok: !1,
			message: `Select at most ${qm} groups.`
		} : {
			ok: !0,
			audience: {
				kind: e,
				groups: n
			}
		};
	}
	return {
		ok: !0,
		audience: { kind: e }
	};
}
function hg(e) {
	if (e.kind === "api_error" && e.status === 409) switch (e.reason) {
		case "changed": return {
			message: "Access for this app changed while you were editing. Review it and save again.",
			refresh: !0
		};
		case "groups_changed": return {
			message: "A selected group was removed. Review the groups and save again.",
			refresh: !0
		};
		default: return {
			message: Qh(e),
			refresh: !0
		};
	}
	return e.kind === "forbidden" ? {
		message: Qh(e),
		refresh: !0
	} : {
		message: Qh(e),
		refresh: !1
	};
}
function gg(e) {
	return e.activeVersion === null && e.hostDeployment?.trim() || null;
}
function _g(e, t) {
	if (!e.access.canUse) return [];
	let n = new Set(t.filter(({ account: t }) => e.linkedAccounts.includes(t.id)).map(({ account: e }) => e.provider));
	return bg(e.app).filter((t) => t.cardinality === "one" && (t.scope === "app" ? !e.appLinks.some((e) => e.requirement === t.requirement && e.provider === t.providerId) : !n.has(t.providerId)));
}
function vg(e, t) {
	let { app: n } = e;
	if (n.activeVersion === null) return gg(n) ? "Not activated" : "No version";
	if (_g(e, t).length > 0) return "Needs account";
	let r = /* @__PURE__ */ new Set([...e.linkedAccounts, ...e.appLinks.map((e) => e.account)]);
	return t.some(({ account: e, health: t }) => r.has(e.id) && t?.apps.some(({ app: e, check: t }) => e === n.id && t?.current && t.status === "credentials_rejected")) ? "Sign in again" : null;
}
function yg(e) {
	return (e.accounts === void 0 ? Object.entries(e.requirements.accounts).map(([e, t]) => ({
		requirement: e,
		scope: t.scope ?? "user",
		providerId: t.provider,
		providerName: t.definition.name,
		cardinality: t.cardinality,
		definition: t.definition
	})) : e.accounts.declared.map((e) => ({
		requirement: e.name,
		scope: e.scope,
		providerId: e.provider,
		providerName: e.definition.name,
		cardinality: "one",
		definition: e.definition
	}))).toSorted((e, t) => e.scope.localeCompare(t.scope) || e.providerName.localeCompare(t.providerName) || e.requirement.localeCompare(t.requirement));
}
function bg(e) {
	return yg(e).map(({ requirement: e, scope: t, providerId: n, providerName: r, cardinality: i }) => ({
		requirement: e,
		scope: t,
		providerId: n,
		providerName: r,
		cardinality: i
	}));
}
function xg(e, t) {
	return {
		resources: {
			...e,
			apps: e.apps.map((e) => {
				let { app: t } = e;
				return Fm(t) && t.name === "Executor" ? {
					...e,
					app: {
						...t,
						name: "Fide"
					}
				} : e;
			})
		},
		catalog: t.map((e) => e.package === "executor" ? {
			...e,
			name: "Fide",
			description: kg,
			auth: e.auth.map((e) => e.label === "Executor API key" ? {
				...e,
				label: "Fide API key"
			} : e)
		} : e)
	};
}
function Sg(e) {
	if (Fm(e)) return kg;
	if (e.copiedFrom) return e.copiedFrom.name === e.name ? "Catalog" : `Catalog · ${e.copiedFrom.name}`;
	let t = [...new Set(bg(e).map((e) => e.providerName))];
	return t.length > 0 ? t.join(", ") : e.repository ? "Custom app" : null;
}
function Cg(e, t) {
	let n = new Set(e.apps.map((e) => e.app.id)), r = [...e.apps];
	for (let e of t.apps) n.has(e.app.id) || (n.add(e.app.id), r.push(e));
	let i = new Set(e.accounts.map((e) => e.account.id)), a = [...e.accounts];
	for (let e of t.accounts) i.has(e.account.id) || (i.add(e.account.id), a.push(e));
	return {
		pendingApp: e.pendingApp || t.pendingApp,
		apps: r,
		accounts: a
	};
}
function wg(e, t) {
	if (!e.access.canUse) return "hidden";
	let n = new Map(e.appLinks.map((e) => [e.account, e.label || e.provider])), r = e.linkedAccounts.filter((e) => !n.has(e)).map((e) => {
		let n = t.find(({ account: t }) => t.id === e);
		return n ? n.account.label || n.provider.definition.name : "Personal account";
	});
	return !n.size && !r.length && !bg(e.app).length ? null : {
		shared: [...n.values()],
		personal: r
	};
}
function Tg(e, t) {
	let n = [
		{
			title: "Only me",
			entries: []
		},
		{
			title: "Selected groups",
			entries: []
		},
		{
			title: "Everyone",
			entries: []
		},
		{
			title: "Other private apps",
			entries: []
		}
	], [r, i, a, o] = n;
	for (let n of e.toSorted((e, t) => e.app.name.localeCompare(t.app.name) || e.app.id.localeCompare(t.app.id))) {
		let { audience: e, creator: s } = n.access;
		(e.kind === "everyone" ? a : e.kind === "groups" ? i : t && s === t ? r : o).entries.push(n);
	}
	return n.filter((e) => e.entries.length);
}
function Eg(e, t) {
	let n = t.trim().toLowerCase();
	return [...n ? e.filter((e) => [
		e.name,
		e.description,
		e.category ?? "",
		e.package,
		e.id
	].join(" ").toLowerCase().includes(n)) : e].toSorted((e, t) => e.name.localeCompare(t.name));
}
function Dg(e) {
	let t = e.name.trim();
	if (!t) return {
		ok: !1,
		field: "name",
		message: "Enter a name for this app."
	};
	let n = e.url.trim();
	if (!n) return {
		ok: !1,
		field: "url",
		message: "Enter a remote MCP server URL."
	};
	let r;
	try {
		r = new URL(n);
	} catch {
		return {
			ok: !1,
			field: "url",
			message: "Enter a valid URL starting with https:// or http://."
		};
	}
	return r.protocol !== "https:" && r.protocol !== "http:" || !r.hostname ? {
		ok: !1,
		field: "url",
		message: "MCP server URL must use https:// or http://."
	} : {
		ok: !0,
		name: t,
		url: r.toString()
	};
}
var Og, kg, Ag = G((() => {
	Vm(), Zh(), Og = [
		{
			kind: "private",
			label: "Only me"
		},
		{
			kind: "everyone",
			label: "Everyone"
		},
		{
			kind: "groups",
			label: "Selected groups"
		}
	], kg = "Manage your apps and connected accounts in Fide.";
}));
// src/gateway/gatewayAccounts.logic.ts
function jg(e) {
	let t = new Map(e.accounts.map((e) => [e.account.id, e])), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let { app: i, linkedAccounts: a, appLinks: o } of e.apps) {
		for (let e of /* @__PURE__ */ new Set([...a, ...o.map((e) => e.account)])) {
			let t = r.get(e) ?? [];
			t.push(i), r.set(e, t);
		}
		for (let e of o) {
			if (n.has(e.account)) continue;
			let i = t.get(e.account);
			n.set(e.account, {
				accountId: e.account,
				providerName: i?.provider.definition.name ?? e.provider,
				label: i?.account.label || e.label,
				health: i?.health,
				linkedApps: r.get(e.account) ?? []
			});
		}
	}
	let i = (e, t) => e.providerName.localeCompare(t.providerName) || e.label.localeCompare(t.label);
	return {
		personal: e.accounts.filter(({ account: e }) => !n.has(e.id)).map(({ account: e, provider: t, health: n }) => ({
			accountId: e.id,
			providerName: t.definition.name,
			label: e.label,
			health: n,
			linkedApps: r.get(e.id) ?? []
		})).toSorted(i),
		appLinked: [...n.values()].toSorted(i)
	};
}
function Mg(e) {
	if (!e) return {
		label: "Connected",
		tone: "neutral"
	};
	let t = !1;
	for (let n of e.apps) {
		let e = n.check;
		if (e?.current) {
			if (e.status === "credentials_rejected" || e.status === "forbidden" || e.status === "upstream_unavailable" || e.status === "check_failed") return {
				label: "Needs attention",
				tone: "warning",
				...e.message ? { detail: e.message } : {}
			};
			e.status === "healthy" && (t = !0);
		}
	}
	return t ? {
		label: "Healthy",
		tone: "success"
	} : {
		label: "Connected",
		tone: "neutral"
	};
}
function Ng(e) {
	return e === "Your Executor access" ? "Your Fide access" : e;
}
function Pg(e, t) {
	return !e.trim() || /[^\s@]+@[^\s@]+/.test(e) ? t : Ng(e);
}
function Fg(e) {
	let t = e?.info;
	return t ? t.username ? `@${t.username}` : t.email ? t.email : t.displayName ? t.displayName : null : null;
}
function Ig(e) {
	let t = [];
	for (let n of e) for (let e of yg(n.app)) {
		if (!(e.scope === "app" ? n.access.canManage : n.access.canUse)) continue;
		let r = Object.values(e.definition.auth), i = r.some((e) => e.type === "oauth2"), a = r.some((e) => e.type === "secrets");
		(i || a) && t.push({
			key: `${n.app.id}:${e.scope}:${e.requirement}`,
			appId: n.app.id,
			appName: n.app.name,
			scope: e.scope,
			requirement: e.requirement,
			providerId: e.providerId,
			providerName: e.providerName,
			hasOAuth: i,
			hasSecrets: a
		});
	}
	return t.toSorted((e, t) => e.appName.localeCompare(t.appName) || e.providerName.localeCompare(t.providerName) || e.scope.localeCompare(t.scope));
}
function Lg(e) {
	let t = [];
	for (let n of e) if (n.access.canManage && !n.access.canUse) for (let e of yg(n.app)) {
		if (e.scope !== "user") continue;
		let r = Object.values(e.definition.auth), i = r.some((e) => e.type === "oauth2"), a = r.some((e) => e.type === "secrets");
		(i || a) && t.push({
			key: `${n.app.id}:${e.scope}:${e.requirement}`,
			appId: n.app.id,
			appName: n.app.name,
			requirement: e.requirement,
			providerId: e.providerId,
			providerName: e.providerName
		});
	}
	return t.toSorted((e, t) => e.appName.localeCompare(t.appName) || e.providerName.localeCompare(t.providerName));
}
function Rg(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function zg(e) {
	if (!Rg(e)) return null;
	let t = e.type;
	if (t === "string" || t === "number" || t === "integer" || t === "boolean") {
		let n = typeof e.title == "string" && e.title.trim() ? e.title.trim() : void 0, r = typeof e.description == "string" && e.description.trim() ? e.description.trim() : void 0, i = Array.isArray(e.enum) ? e.enum.filter((e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean").map(String) : void 0;
		return {
			type: t,
			...n === void 0 ? {} : { title: n },
			...r === void 0 ? {} : { description: r },
			...i && i.length > 0 ? { options: i } : {}
		};
	}
	if (Array.isArray(e.anyOf)) {
		for (let t of e.anyOf) if (Rg(t) && t.type !== "null") {
			let n = zg(t);
			if (n) {
				let t = typeof e.title == "string" && e.title.trim() ? e.title.trim() : n.title, r = typeof e.description == "string" && e.description.trim() ? e.description.trim() : n.description;
				return {
					...n,
					...t === void 0 ? {} : { title: t },
					...r === void 0 ? {} : { description: r }
				};
			}
		}
	}
	return null;
}
function Bg(e) {
	return e.replaceAll(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^\w/, (e) => e.toUpperCase());
}
function Vg(e) {
	if (e.type !== "secrets") return null;
	let t = e.fields;
	if (!Rg(t) || !Rg(t.properties)) return null;
	let n = new Set(Array.isArray(t.required) ? t.required.filter((e) => typeof e == "string") : []), r = new Set(Array.isArray(t.plain) ? t.plain.filter((e) => typeof e == "string") : []), i = [];
	for (let [e, a] of Object.entries(t.properties)) {
		let t = zg(a);
		t && i.push({
			name: e,
			label: t.title ?? Bg(e),
			...t.description === void 0 ? {} : { description: t.description },
			type: t.type,
			required: n.has(e),
			secret: t.type === "string" && !r.has(e) && t.options === void 0,
			...t.options === void 0 ? {} : { options: t.options }
		});
	}
	return { fields: i };
}
function Hg(e, t) {
	let n = {};
	for (let r of e.fields) {
		let e = t[r.name] ?? "";
		(e !== "" || r.required) && (r.type === "boolean" ? n[r.name] = e === "true" : r.type === "number" || r.type === "integer" ? n[r.name] = Number(e) : n[r.name] = e);
	}
	return n;
}
function Ug(e, t) {
	return e.fields.every((e) => !e.required || (t[e.name] ?? "").trim().length > 0);
}
function Wg(e, t) {
	let n = [];
	if (t && n.push({
		key: "current",
		label: "Current client"
	}), e.grant === "authorization_code") {
		for (let { id: t, clientId: r } of e.clients) n.push({
			key: "saved:" + t,
			label: r,
			selection: { id: t }
		});
		e.mode === "automatic" && n.push({
			key: "automatic",
			label: "Automatic",
			selection: { automatic: !0 }
		});
	}
	return {
		choices: n,
		initial: !t && e.clients.length > 1 ? void 0 : n[0]
	};
}
var Gg, Kg, qg = G((() => {
	Ag(), Gg = (e) => e.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), Kg = (e, t) => Gg(e) === Gg(t);
})), Jg, Yg, Xg, Zg, Qg, $g, e_, t_, n_, r_, i_, a_, o_ = G((() => {
	Jg = V.Record(V.String, V.Json), Yg = V.Struct({
		const: V.String,
		title: V.String
	}), Xg = V.Union([
		V.Union([
			Ne.LegacyTitledEnum,
			V.Union([Ne.UntitledSingleSelectEnum, V.Struct({
				type: V.Literal("string"),
				title: Ne.optional(V.String),
				description: Ne.optional(V.String),
				oneOf: V.Array(Yg),
				default: Ne.optional(V.String)
			})]),
			V.Union([Ne.UntitledMultiSelectEnum, V.Struct({
				type: V.Literal("array"),
				title: Ne.optional(V.String),
				description: Ne.optional(V.String),
				minItems: Ne.optional(V.Int),
				maxItems: Ne.optional(V.Int),
				items: V.Struct({ anyOf: V.Array(Yg) }),
				default: Ne.optional(V.Array(V.String))
			})])
		]),
		Ne.ElicitationString,
		Ne.ElicitationNumber,
		Ne.ElicitationBoolean
	]), Zg = V.Struct({
		$schema: Ne.optional(V.String),
		type: V.Literal("object"),
		properties: V.Record(V.String, Xg),
		required: Ne.optional(V.Array(V.String))
	}), Qg = V.Struct({
		...Ne.ElicitRequestFormParams.fields,
		mode: V.Literal("form"),
		requestedSchema: V.toEncoded(Zg),
		_meta: V.optional(Jg)
	}), V.Union([V.Struct({
		...Ne.ElicitAcceptResult.fields,
		_meta: V.optional(Jg)
	}), V.Struct({
		...Ne.ElicitDeclineResult.fields,
		_meta: V.optional(Jg)
	})]), $g = {
		requestId: V.NonEmptyString,
		expiresAt: V.Number,
		elicitation: Qg
	}, e_ = V.Union([V.Struct({
		...$g,
		status: V.Literal("approval-required"),
		invocation: V.Struct({
			tool: V.String,
			input: V.Json
		})
	}), V.Struct({
		...$g,
		status: V.Literal("input-required"),
		tool: V.Struct({ tool: V.String })
	})]), t_ = V.Union([V.Struct({
		status: V.Literal("pending"),
		request: e_,
		appName: V.optionalKey(V.String)
	}), V.Struct({ status: V.Literals(["answered", "unavailable"]) })]), n_ = V.optionalKey(V.NonEmptyString), r_ = V.Union([V.Struct({
		status: V.Literal("completed"),
		value: V.Json,
		reference: n_
	}), V.Struct({
		status: V.Literal("approval-required"),
		requestId: V.NonEmptyString
	})]), i_ = V.Union([
		V.Struct({
			status: V.Literal("completed"),
			value: V.Json,
			toolError: V.optionalKey(V.Boolean)
		}),
		V.Struct({
			status: V.Literal("failed"),
			reason: V.Literals([
				"expired",
				"context-changed",
				"execution-failed"
			]),
			context: V.optionalKey(V.Literal("unconfirmed"))
		}),
		...[
			"denied",
			"cancelled",
			"already-consumed"
		].map((e) => V.Struct({ status: V.Literal(e) }))
	]), a_ = V.Union([V.Struct({
		status: V.Literal("answered"),
		result: i_,
		reference: n_
	}), V.Struct({
		status: V.Literal("unavailable"),
		reference: n_
	})]);
})), X, s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __, v_, y_, b_ = G((() => {
	X = V.String, s_ = V.optionalKey(X), c_ = V.Record(X, V.Unknown), l_ = V.Struct({
		path: X,
		size: V.Number,
		content: s_,
		binary: V.optionalKey(V.Boolean)
	}), u_ = V.Struct({
		id: X,
		createdAt: X,
		sourceCommit: V.NullOr(X),
		files: V.NonEmptyArray(l_)
	}), d_ = V.Struct({
		name: X,
		version: X,
		file: X,
		files: V.Array(X),
		content: X
	}), f_ = V.Struct({
		name: X,
		inputSchema: c_,
		outputSchema: V.optionalKey(c_)
	}), p_ = V.Union([V.Struct({
		path: X,
		object: X,
		size: V.Number
	}), V.Struct({
		path: X,
		content: X,
		encoding: V.optionalKey(V.Literal("base64"))
	})]), m_ = V.Struct({ revision: V.Struct({ commit: X }) }), h_ = V.Struct({
		id: X,
		workflow: X,
		status: X,
		createdAt: X,
		output: V.optionalKey(V.Json),
		error: s_,
		failure: V.optionalKey(V.Json)
	}), g_ = V.Union([V.Struct({
		kind: V.Literal("cron"),
		calendar: V.Struct({
			expression: X,
			timezone: X
		})
	}), V.Struct({
		kind: V.Literal("interval"),
		milliseconds: V.Number
	})]), __ = V.Struct({
		id: X,
		name: X,
		enabled: V.Boolean,
		actor: V.NullOr(X),
		approvalMode: V.Literals(["automatic", "browser"]),
		activeRun: V.NullOr(X),
		nextAt: V.NullOr(X),
		timing: g_,
		reconnectAccount: s_,
		accountRequired: s_
	}), v_ = V.Struct({
		id: X,
		name: X,
		status: X,
		createdAt: X
	}), y_ = {
		workspace: V.Struct({
			...m_.fields,
			canEdit: V.Boolean,
			files: V.NonEmptyArray(p_)
		}),
		runs: V.Struct({
			next: V.NullOr(X),
			runs: V.Array(V.Struct({
				run: X,
				name: X,
				status: X,
				startedAt: X
			}))
		}),
		"records/calls": V.Struct({
			next: V.NullOr(X),
			calls: V.Array(V.Struct({
				id: X,
				name: V.NullOr(X),
				kind: X,
				caller: V.NullOr(X),
				startedAt: X,
				trace: V.NullOr(X),
				durationMs: V.Number,
				outcome: X
			}))
		}),
		"webhook-sources": V.Array(V.Struct({
			id: X,
			account: X,
			label: X,
			status: X,
			config: V.Record(X, V.Json)
		})),
		skills: V.Struct({
			version: X,
			skills: V.Array(V.Struct({
				name: X,
				description: X
			}))
		}),
		versions: V.Array(V.Struct({
			id: X,
			createdAt: X,
			fileCount: V.Number
		})),
		workflows: V.Array(V.Struct({
			name: X,
			description: s_,
			inputSchema: c_,
			outputSchema: V.optionalKey(c_)
		})),
		"workflow-runs": V.Struct({
			items: V.Array(h_),
			next: s_
		}),
		"schedules/definitions": V.Array(V.Struct({
			name: X,
			tool: X,
			timing: g_,
			scope: V.optionalKey(V.Literal("app")),
			settings: V.NullOr(__)
		})),
		schedules: V.Array(__),
		"webhook-definitions": V.Array(V.Struct({
			name: X,
			account: X,
			configSchema: c_
		})),
		webhooks: V.Array(v_)
	};
}));
// src/gateway/gatewayClient.ts
function x_(e) {
	if (e === null) return null;
	let t;
	try {
		t = new URL(e);
	} catch {
		return null;
	}
	let n = [
		"localhost",
		"127.0.0.1",
		"[::1]"
	].includes(t.hostname);
	return (t.protocol === "https:" || t.protocol === "http:" && n) && t.origin === e ? t.origin : null;
}
function S_(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function C_(e, t) {
	let n = e[t];
	return typeof n == "string" && n.trim().length > 0 ? n : void 0;
}
function w_(e) {
	return (e.headers.get("content-type")?.toLowerCase() ?? "").includes("text/html");
}
async function T_(e) {
	try {
		let t = await e.text();
		if (!t.trim()) return {};
		let n = JSON.parse(t);
		if (!S_(n)) return {};
		let r = C_(n, "_tag") ?? C_(n, "tag"), i = C_(n, "message"), a = C_(n, "title"), o = C_(n, "description"), s = C_(n, "code"), c = C_(n, "reason");
		return {
			...r === void 0 ? {} : { tag: r },
			...i === void 0 ? {} : { message: i },
			...a === void 0 ? {} : { title: a },
			...o === void 0 ? {} : { description: o },
			...s === void 0 ? {} : { code: s },
			...c === void 0 ? {} : { reason: c }
		};
	} catch {
		return {};
	}
}
function E_(e, t, n = N_) {
	let r = n.replace(/\/+$/, ""), i = t.startsWith("/") ? t : `/${t}`;
	return `${r}/api/organizations/${encodeURIComponent(e)}${i}`;
}
function D_(e, t) {
	let n = new URLSearchParams();
	for (let [e, r] of Object.entries(t)) r !== void 0 && n.set(e, String(r));
	let r = n.toString();
	return r.length > 0 ? `${e}?${r}` : e;
}
function O_(e = {}) {
	let t = e.fetch ?? globalThis.fetch.bind(globalThis), n = e.basePath ?? N_;
	async function r(e, r, i) {
		let a = e.trim();
		if (!a) return {
			ok: !1,
			error: {
				kind: "unavailable",
				message: "No active workspace is selected."
			}
		};
		let o = E_(a, r, n), s = { Accept: "application/json" }, c;
		i.body !== void 0 && (s["Content-Type"] = "application/json", c = JSON.stringify(i.body));
		let l;
		try {
			l = await t(o, {
				method: i.method,
				headers: s,
				credentials: "same-origin",
				cache: "no-store",
				...c === void 0 ? {} : { body: c },
				...i.signal === void 0 ? {} : { signal: i.signal }
			});
		} catch (e) {
			return {
				ok: !1,
				error: {
					kind: "unavailable",
					message: "Could not reach the workspace tools gateway.",
					cause: e
				}
			};
		}
		if (l.status === 401) return {
			ok: !1,
			error: {
				kind: "unauthenticated",
				status: 401,
				message: (await T_(l)).message ?? "Sign in to Fide to access workspace tools."
			}
		};
		if (l.status === 403) {
			let e = await T_(l);
			return {
				ok: !1,
				error: {
					kind: "forbidden",
					status: 403,
					message: e.message ?? e.description ?? "Your workspace role does not allow this action.",
					...e.tag === void 0 ? {} : { tag: e.tag }
				}
			};
		}
		if (l.status >= 500) {
			let e = await T_(l);
			return {
				ok: !1,
				error: {
					kind: "unavailable",
					status: l.status,
					message: e.message ?? `Workspace tools gateway is temporarily unavailable (HTTP ${l.status}).`
				}
			};
		}
		if (!l.ok) {
			if (l.status === 404 && w_(l)) return {
				ok: !1,
				error: {
					kind: "unavailable",
					status: 404,
					message: "Workspace tools gateway is unavailable on this host."
				}
			};
			let e = await T_(l);
			return {
				ok: !1,
				error: {
					kind: "api_error",
					status: l.status,
					message: e.message ?? e.description ?? e.title ?? `Gateway request failed (HTTP ${l.status}).`,
					...e.tag === void 0 ? {} : { tag: e.tag },
					...e.title === void 0 ? {} : { title: e.title },
					...e.description === void 0 ? {} : { description: e.description },
					...e.code === void 0 ? {} : { code: e.code },
					...e.reason === void 0 ? {} : { reason: e.reason }
				}
			};
		}
		return {
			ok: !0,
			response: l,
			path: o
		};
	}
	async function i(e, t, n, r) {
		let i = await a(e, t, n, r);
		return i.ok ? {
			ok: !0,
			data: i.data.value
		} : i;
	}
	async function a(e, t, n, i) {
		let a = await r(e, t, i);
		if (!a.ok) return a;
		if (w_(a.response)) return {
			ok: !1,
			error: {
				kind: "unavailable",
				status: a.response.status,
				message: "Workspace tools gateway is unavailable on this host."
			}
		};
		let o;
		try {
			o = await a.response.json();
		} catch (e) {
			return {
				ok: !1,
				error: {
					kind: "drift",
					path: a.path,
					message: `Gateway returned malformed JSON for ${a.path}.`,
					cause: e
				}
			};
		}
		let s = V.decodeUnknownResult(n)(o);
		return Pe.isFailure(s) ? {
			ok: !1,
			error: {
				kind: "drift",
				path: a.path,
				message: `Gateway response for ${a.path} did not match the expected contract: ${s.failure.message}`,
				cause: s.failure
			}
		} : {
			ok: !0,
			data: {
				value: s.success,
				response: a.response,
				path: a.path
			}
		};
	}
	async function o(e, t, n) {
		let i = await r(e, t, n);
		return i.ok ? w_(i.response) ? {
			ok: !1,
			error: {
				kind: "unavailable",
				status: i.response.status,
				message: "Workspace tools gateway is unavailable on this host."
			}
		} : {
			ok: !0,
			data: void 0
		} : i;
	}
	return {
		frameworkRelease: (e) => i(e, "/framework/release", V.Struct({ version: V.NonEmptyString }), { method: "GET" }),
		createApp: (e, t, n) => i(e, "/apps", dh, {
			method: "POST",
			body: {
				name: t,
				files: n
			}
		}),
		copyApp: (e, t, n) => i(e, "/apps/copies", dh, {
			method: "POST",
			body: {
				name: n,
				from: { app: t }
			}
		}),
		commitSource: (e, t, n, r, a) => i(e, `/apps/${encodeURIComponent(t)}/commits`, m_, {
			method: "POST",
			body: {
				expected: n,
				files: r,
				message: a
			}
		}),
		deploySource: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/deploy`, V.Struct({ app: dh }), {
			method: "POST",
			body: { commit: n }
		}),
		installCommunityApp: (e, t, n) => i(e, "/apps/copies", dh, {
			method: "POST",
			body: {
				name: t,
				from: {
					package: n.name,
					commit: n.commit
				}
			}
		}),
		startWorkflow: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/workflow-runs`, h_, {
			method: "POST",
			body: n
		}),
		stopWorkflow: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/workflow-runs/${encodeURIComponent(n)}/terminate`, h_, { method: "POST" }),
		scheduleAction: (e, t, n, r) => {
			let a = `/apps/${encodeURIComponent(t)}/schedules/${encodeURIComponent(n)}`;
			if (!("id" in r)) return i(e, a, __, {
				method: "PATCH",
				body: r
			});
			let o = `${a}/copies/${encodeURIComponent(r.id)}`;
			return "operation" in r ? r.operation === "run" ? i(e, o + "/run", __, { method: "POST" }) : i(e, o, __, { method: "DELETE" }) : i(e, o, __, {
				method: "PATCH",
				body: {
					enabled: r.enabled,
					approvalMode: r.approvalMode
				}
			});
		},
		configureWebhookSource: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/webhook-sources/${encodeURIComponent(n)}/config`, V.Struct({ id: V.String }), {
			method: "PUT",
			body: { config: r }
		}),
		createWebhook: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/webhooks`, v_, {
			method: "POST",
			body: n
		}),
		webhookSetup: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/webhooks/${encodeURIComponent(n)}/setup-link`, V.Struct({ url: V.String }), { method: "GET" }),
		webhookAction: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/webhooks/${encodeURIComponent(n)}${r === "remove" ? "" : "/reconcile"}`, v_, { method: r === "remove" ? "DELETE" : "POST" }),
		runAction: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/runs/${encodeURIComponent(n)}/${r}`, V.Struct({ note: V.String }), { method: "POST" }),
		recordDetails: (e, t, n, r, a) => i(e, `/apps/${encodeURIComponent(t)}/${n}/${encodeURIComponent(r)}`, V.Json, {
			method: "GET",
			signal: a
		}),
		appSection: (e, t, n, r, a) => i(e, `/apps/${encodeURIComponent(t)}/${n}${a ? `?${n === "workflow-runs" ? "cursor" : "before"}=${encodeURIComponent(a)}` : ""}`, y_[n], {
			method: "GET",
			signal: r
		}),
		appSkill: (e, t, n, r, a, o) => i(e, D_(`/apps/${encodeURIComponent(t)}/skills/${encodeURIComponent(n)}`, {
			version: r,
			file: a
		}), d_, {
			method: "GET",
			signal: o
		}),
		runTool: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/tools/run`, r_, {
			method: "POST",
			body: n
		}),
		toolApproval: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/tools/approvals/${encodeURIComponent(n)}`, t_, {
			method: "GET",
			signal: r
		}),
		answerToolApproval: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/tools/approvals/${encodeURIComponent(n)}`, a_, {
			method: "POST",
			body: { response: r }
		}),
		appTool: (e, t, n, r, a) => i(e, D_(`/apps/${encodeURIComponent(t)}/tools/${encodeURIComponent(n)}`, { version: r }), f_, {
			method: "GET",
			signal: a
		}),
		appSource: (e, t, n, r) => i(e, D_(`/apps/${encodeURIComponent(t)}/source/display`, { version: n }), u_, {
			method: "GET",
			signal: r
		}),
		appSourceFile: (e, t, n, r, a) => i(e, D_(`/apps/${encodeURIComponent(t)}/versions/${encodeURIComponent(n)}/display/file`, { path: r }), l_, {
			method: "GET",
			signal: a
		}),
		renameApp: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/name`, dh, {
			method: "PATCH",
			body: { name: n }
		}),
		listResources: (e, t) => i(e, D_("/resources", { view: t?.view }), xh, {
			method: "GET",
			...t?.signal === void 0 ? {} : { signal: t.signal }
		}),
		getAppAccess: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}/access`, th, {
			method: "GET",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		updateAppAccess: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/access`, th, {
			method: "PATCH",
			body: n,
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		listCatalog: (e, t, n) => i(e, D_("/catalog", {
			search: t?.search,
			limit: t?.limit
		}), F_, {
			method: "GET",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		installCatalogApp: (e, t, n) => i(e, "/apps/install", dh, {
			method: "POST",
			body: t,
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		importMcpApp: (e, t, n) => i(e, "/apps/import", dh, {
			method: "POST",
			body: { source: {
				kind: "mcp",
				name: t.name,
				url: t.url
			} },
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		activateApp: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/activate`, fh, {
			method: "POST",
			body: n,
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		removeApp: (e, t, n) => i(e, `/apps/${encodeURIComponent(t)}`, Jh, {
			method: "DELETE",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		getAccount: (e, t, n) => i(e, `/accounts/${encodeURIComponent(t)}`, wh, {
			method: "GET",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		checkAccount: (e, t) => i(e, `/accounts/${encodeURIComponent(t)}/health`, _h, { method: "POST" }),
		updateAccount: (e, t, n) => i(e, `/accounts/${encodeURIComponent(t)}`, ph, {
			method: "PATCH",
			body: n
		}),
		disconnectAccount: (e, t, n) => i(e, `/accounts/${encodeURIComponent(t)}`, Yh, {
			method: "DELETE",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		getAccountConnection: (e, t, n) => i(e, `/connections/${encodeURIComponent(t)}`, Nh, {
			method: "GET",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		submitAccountConnection: (e, t, n, r) => i(e, `/connections/${encodeURIComponent(t)}/submit`, ph, {
			method: "POST",
			body: n,
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		getOAuthSetup: (e, t, n, r) => i(e, `/providers/${encodeURIComponent(t)}/oauth/${encodeURIComponent(n)}/setup`, Ph, {
			method: "GET",
			...r ? { signal: r } : {}
		}),
		startAccountConnectionOAuth: (e, t, n, r) => i(e, `/connections/${encodeURIComponent(t)}/oauth/start`, Fh, {
			method: "POST",
			body: n,
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		listAppAccountLinks: (e, t, n, r) => i(e, `/apps/${encodeURIComponent(t)}/accounts/${n}`, I_, {
			method: "GET",
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		getAppAccountRequirement: (e, t, n, r, a) => i(e, `/apps/${encodeURIComponent(t)}/accounts/${n}/${encodeURIComponent(r)}`, Oh, {
			method: "GET",
			...a?.signal === void 0 ? {} : { signal: a.signal }
		}),
		linkAppAccount: (e, t, n, r, a, o) => i(e, `/apps/${encodeURIComponent(t)}/accounts/${n}/${encodeURIComponent(r)}/${encodeURIComponent(a)}`, Eh, {
			method: "PUT",
			...o?.signal === void 0 ? {} : { signal: o.signal }
		}),
		unlinkAppAccount: (e, t, n, r, a, o) => i(e, `/apps/${encodeURIComponent(t)}/accounts/${n}/${encodeURIComponent(r)}/${encodeURIComponent(a)}`, Xh, {
			method: "DELETE",
			...o?.signal === void 0 ? {} : { signal: o.signal }
		}),
		startAppAccountConnection: (e, t, n, r, a = {}, o) => i(e, `/apps/${encodeURIComponent(t)}/accounts/${n}/${encodeURIComponent(r)}/connections`, Mh, {
			method: "POST",
			body: a,
			...o?.signal === void 0 ? {} : { signal: o.signal }
		}),
		listAppTools: (e, t, n, r) => i(e, D_(`/apps/${encodeURIComponent(t)}/tools/index`, { version: n?.version }), Rh, {
			method: "GET",
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		listMcpConnections: (e, t) => i(e, "/mcp-connections", L_, {
			method: "GET",
			...t?.signal === void 0 ? {} : { signal: t.signal }
		}),
		createMcpConnection: (e, t, n) => i(e, "/mcp-connections", Gh, {
			method: "POST",
			body: t,
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		updateMcpConnection: (e, t, n, r) => i(e, `/mcp-connections/${encodeURIComponent(t)}`, Gh, {
			method: "PUT",
			body: n,
			...r?.signal === void 0 ? {} : { signal: r.signal }
		}),
		listConnectedClients: async (e, t) => {
			let n = await a(e, "/mcp-agents", R_, {
				method: "GET",
				...t?.signal === void 0 ? {} : { signal: t.signal }
			});
			if (!n.ok) return n;
			let r = x_(n.data.response.headers.get(P_));
			return r === null ? {
				ok: !1,
				error: {
					kind: "drift",
					path: n.data.path,
					message: `Gateway proxy response for ${n.data.path} has no valid ${P_} header.`
				}
			} : {
				ok: !0,
				data: {
					clients: n.data.value,
					gatewayOrigin: r
				}
			};
		},
		listGroups: (e, t) => i(e, "/groups", $m, {
			method: "GET",
			...t?.signal === void 0 ? {} : { signal: t.signal }
		}),
		revokeConnectedClient: (e, t, n) => o(e, `/mcp-agents/${encodeURIComponent(t)}/revoke`, {
			method: "POST",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		}),
		revokeMcpConnection: (e, t, n) => o(e, `/mcp-connections/${encodeURIComponent(t)}/revoke`, {
			method: "POST",
			...n?.signal === void 0 ? {} : { signal: n.signal }
		})
	};
}
function k_(e, t, n) {
	let r = new URL(t, e);
	if (r.origin !== e || !r.pathname.startsWith("/fide/gateway/")) throw Error("Invalid gateway destination.");
	let i = new Headers(n?.headers);
	return i.set("X-Fide-Client", "t3-desktop"), new Request(r, {
		...n,
		headers: i,
		credentials: "include",
		redirect: "error"
	});
}
function A_(e, { access: t, ...n }) {
	return k_(e, "/fide/gateway/t3/approve", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			...n,
			...t
		})
	});
}
async function j_(e) {
	if (!Qp) return 503;
	try {
		let t = await fetch(A_(Qp, e));
		if (!t.ok) return t.status;
		let n = await t.json();
		return z_(n) ? n.callbackUrl : 502;
	} catch {
		return 502;
	}
}
async function M_(e, t) {
	if (!Qp) throw Error("Fide is not configured.");
	let n = await fetch(k_(Qp, "/fide/gateway/t3/revoke", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e),
		signal: t
	}));
	if (n.status !== 204) throw Error(n.status === 409 ? "Access changed. Review Authorizations before retrying." : "Couldn’t confirm revocation. Retry or review Authorizations.");
}
var N_, P_, F_, I_, L_, R_, Z, z_, B_ = G((() => {
	o_(), b_(), em(), Zh(), N_ = "/fide/gateway", P_ = "X-Fide-Gateway-Origin", F_ = V.Array(Ch), I_ = V.Array(Eh), L_ = V.Array(Gh), R_ = V.Array(qh), Z = O_({ fetch: async (e, t) => {
		if (!Qp) throw Error("Fide is not configured.");
		return fetch(k_(Qp, String(e), t));
	} }), z_ = V.is(V.Struct({ callbackUrl: V.NonEmptyString }));
}));
// src/gateway/gatewayQueries.ts
function V_(e, t, n) {
	return z.make((t) => (t($_(e)), H.promise(n))).pipe(z.setIdleTTL(Z_), z.withLabel(`gateway:${t}`));
}
function H_(e, t) {
	return JSON.stringify([e, t]);
}
function U_(e) {
	let t = e1(e);
	ce.set(t, ce.get(t) + 1);
}
function W_(e) {
	return e.kind === "unauthenticated" || e.kind === "drift";
}
function G_(e, t, n) {
	return e.ok ? !t.ok && W_(t.error) ? t : !n.ok && W_(n.error) ? n : {
		ok: !0,
		data: xg(t.ok ? Cg(e.data, t.data) : e.data, n.ok ? n.data : [])
	} : e;
}
function K_(e, t) {
	let n = /* @__PURE__ */ new Map();
	return e.resources.accounts.forEach((e, r) => {
		let i = t[r];
		i?.ok && n.set(e.account.id, i.data);
	}), {
		ok: !0,
		data: {
			...e,
			detailsById: n
		}
	};
}
function q_(e, t, n) {
	return e.ok ? t.ok ? !n.ok && W_(n.error) ? n : {
		ok: !0,
		data: {
			connections: e.data,
			...xg(t.data, n.ok ? n.data : [])
		}
	} : t : e;
}
function J_() {
	let { session: e } = gm();
	return se(n1(e.id ?? "signed-out"));
}
function Y_(e) {
	let t = $_(e);
	ce.set(t, ce.get(t) + 1);
}
function X_(e, t) {
	let n = se(t);
	if (d(() => {
		let n = ce.get(t);
		n._tag !== "Success" || n.waiting || (!n.value.ok || Date.now() - n.timestamp > Q_) && Y_(e);
	}, [e, t]), n._tag === "Failure") throw je.squash(n.cause);
	let r = Me.isSuccess(n) ? n.value : null;
	return {
		data: r?.ok ? r.data : null,
		error: r !== null && !r.ok ? r.error : null,
		loading: r === null,
		refreshing: r !== null && n.waiting,
		refresh: () => Y_(e)
	};
}
var Z_, Q_, $_, e1, t1, n1, r1 = G((() => {
	xm(), Ag(), B_(), Z_ = 3e5, Q_ = 6e4, $_ = z.family((e) => z.make(0).pipe(z.keepAlive, z.withLabel(`gateway-refresh:${e}`))), e1 = z.family((e) => z.make(0).pipe(z.keepAlive, z.withLabel(`gateway-clients-refresh:${e}`))), t1 = { suspendOnWaiting: !0 }, n1 = z.family((e) => {
		let t = z.family((e) => {
			let [t, n] = JSON.parse(e);
			return V_(t, `resources:${e}`, (e) => Z.listResources(t, {
				view: n,
				signal: e
			}));
		}), n = z.family((e) => V_(e, `catalog:${e}`, (t) => Z.listCatalog(e, void 0, { signal: t }))), r = z.family((e) => V_(e, `mcp-connections:${e}`, (t) => Z.listMcpConnections(e, { signal: t }))), i = z.family((e) => z.make((t) => (t($_(e)), t(e1(e)), H.promise((t) => Z.listConnectedClients(e, { signal: t })))).pipe(z.setIdleTTL(Z_), z.withLabel(`gateway:mcp-agents:${e}`))), a = z.family((e) => V_(e, `groups:${e}`, (t) => Z.listGroups(e, { signal: t }))), o = z.family((e) => {
			let [t, n] = JSON.parse(e);
			return V_(t, `account:${e}`, (e) => Z.getAccount(t, n, { signal: e }));
		}), s = z.family((e) => z.make((r) => H.gen(function* () {
			let [i, a, o] = yield* H.all([
				r.result(t(H_(e, "available")), t1),
				r.result(t(H_(e, "managed")), t1),
				r.result(n(e), t1)
			], { concurrency: "unbounded" });
			return G_(i, a, o);
		})).pipe(z.setIdleTTL(Z_), z.withLabel(`gateway-directory:${e}`))), c = z.family((e) => z.make((t) => H.gen(function* () {
			let n = yield* t.result(s(e), t1);
			if (!n.ok) return n;
			let r = yield* H.forEach(n.data.resources.accounts, (n) => t.result(o(H_(e, n.account.id)), t1), { concurrency: "unbounded" });
			return K_(n.data, r);
		})).pipe(z.setIdleTTL(Z_), z.withLabel(`gateway-accounts:${e}`))), l = z.family((e) => z.make((i) => H.gen(function* () {
			let [a, o, s] = yield* H.all([
				i.result(r(e), t1),
				i.result(t(H_(e, "available")), t1),
				i.result(n(e), t1)
			], { concurrency: "unbounded" });
			return q_(a, o, s);
		})).pipe(z.setIdleTTL(Z_), z.withLabel(`gateway-connections:${e}`)));
		return z.make({
			mcpConnectionsAtom: r,
			gatewayConnectedClientsAtom: i,
			gatewayGroupsAtom: a,
			gatewayDirectoryAtom: s,
			gatewayAccountsAtom: c,
			gatewayConnectionsAtom: l
		}).pipe(z.setIdleTTL(Z_));
	});
}));
// src/gateway/gatewayTabs.ts
function i1(e) {
	return e.toLowerCase();
}
function a1(e) {
	return "skills/" + encodeURIComponent(e);
}
function o1(e) {
	if (!e.startsWith("skills/")) return null;
	try {
		return decodeURIComponent(e.slice(7)) || null;
	} catch {
		return null;
	}
}
function s1(e, t, n = "details") {
	return `servers/${e}/${t === null ? "full" : "named/" + t}/${n}`;
}
function c1(e) {
	let t = /^servers\/([\w-]+)\/(?:full|named\/([\w-]+))\/([\w-]+)$/.exec(e);
	if (!t) return null;
	let [, n, r, i] = t;
	return !n || !i || !Object.hasOwn(u1, i) ? null : {
		workspace: n,
		id: r ?? null,
		tab: i
	};
}
var l1, u1, d1 = G((() => {
	l1 = ["Apps", "Accounts"], u1 = {
		details: "Details",
		projects: "Projects",
		connect: "Connect",
		authorizations: "Authorizations"
	};
})), f1 = /* @__PURE__ */ ei({ default: () => p1 });
function p1({ workspace: e, onClose: t }) {
	let n = e.publicId, r = J_(), i = X_(n, r.gatewayDirectoryAtom(n)), a = X_(n, r.gatewayConnectionsAtom(n)), o = i.data?.resources, s = o && jg(o), c = i.loading ? "Loading…" : "Unavailable", l = {
		Apps: {
			icon: Ci,
			label: "Apps",
			count: o ? `${o.apps.length} installed` : c
		},
		Accounts: {
			icon: Ea,
			label: "Accounts",
			count: s ? `${s.personal.length} personal · ${s.appLinked.length} shared` : c
		},
		Servers: {
			icon: Fa,
			label: "Workspace servers",
			count: a.data ? `${a.data.connections.length + 1} servers` : a.loading ? "Loading…" : "Unavailable"
		}
	};
	return /* @__PURE__ */ R(dm, {
		title: "Tools",
		children: [/* @__PURE__ */ R("p", {
			className: "py-4 text-sm text-muted-foreground",
			children: [
				"Manage apps, accounts and workspace servers for ",
				e.name,
				" in Settings → Tools."
			]
		}), [...l1, "Servers"].map((e) => {
			let { icon: n, label: r, count: i } = l[e];
			return /* @__PURE__ */ R(de, {
				to: "/settings/tools",
				hash: e === "Servers" ? "" : i1(e),
				onClick: t,
				className: "flex flex-wrap items-center gap-3 px-2 py-4 hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
				children: [
					/* @__PURE__ */ L("span", {
						className: "flex size-8 items-center justify-center rounded-lg border border-foreground/10 text-muted-foreground",
						children: /* @__PURE__ */ L(n, {
							className: "size-4",
							"aria-hidden": !0
						})
					}),
					/* @__PURE__ */ L("span", {
						className: "font-medium",
						children: r
					}),
					/* @__PURE__ */ L("span", {
						className: "ms-auto text-xs text-muted-foreground tabular-nums",
						children: i
					}),
					/* @__PURE__ */ L(qi, {
						className: "size-4 text-muted-foreground rtl:rotate-180",
						"aria-hidden": !0
					})
				]
			}, e);
		})]
	});
}
var m1 = G((() => {
	J(), pm(), qg(), r1(), d1();
})), h1, g1, _1, v1 = G((() => {
	h1 = fe(() => Promise.resolve().then(() => (Tm(), Cm))), g1 = fe(() => Promise.resolve().then(() => (Mm(), Am))), _1 = fe(() => Promise.resolve().then(() => (m1(), f1)));
})), y1 = G((() => {})), b1 = G((() => {})), x1 = G((() => {
	tc(), rc(), ec(), Ks(), Lc(), y1(), _s(), b1(), y1(), Vc(), Mc();
}));
// src/workspaceApi.ts
function S1(e, t) {
	return e instanceof $s && typeof e.data == "string" ? e.data : t;
}
var C1, w1 = G((() => {
	x1(), tc(), C1 = {
		auth: { linkedSocialProviders: zc("auth:linkedSocialProviders") },
		workspaces: {
			list: zc("workspaces:list"),
			create: zc("workspaces:create"),
			rename: zc("workspaces:rename"),
			updateSlug: zc("workspaces:updateSlug"),
			generateIconUploadUrl: zc("workspaces:generateIconUploadUrl"),
			updateIcon: zc("workspaces:updateIcon")
		},
		members: {
			list: zc("members:list"),
			remove: zc("members:remove"),
			setMemberRole: zc("members:setMemberRole"),
			leave: zc("members:leave")
		},
		invites: {
			sendEmail: zc("invites:sendEmail"),
			list: zc("invites:list"),
			revoke: zc("invites:revoke"),
			requestVerification: zc("invites:requestVerification"),
			accept: zc("invites:accept")
		},
		workspaceProjects: {
			listForUser: zc("workspaceProjects:listForUser"),
			add: zc("workspaceProjects:add"),
			remove: zc("workspaceProjects:remove"),
			rekey: zc("workspaceProjects:rekey")
		}
	};
}));
// src/workspaceUrl.ts
function T1() {
	try {
		return typeof window > "u" ? null : window.localStorage.getItem(k1);
	} catch {
		return null;
	}
}
function E1(e) {
	try {
		if (typeof window > "u") return;
		e === null ? window.localStorage.removeItem(k1) : window.localStorage.setItem(k1, e);
	} catch {}
}
function D1(e, t) {
	if (t !== null) {
		let n = e.find((e) => e.publicId === t);
		if (n) return n;
	}
	return e[0] ?? null;
}
function O1(e, t) {
	if (!URL.canParse(e)) return null;
	let n = new URL(e);
	if (n.protocol !== "https:" || n.origin !== t || n.pathname !== "/") return null;
	let r = n.searchParams.getAll("fideInvite");
	return r.length === 1 && r[0] && /^[0-9a-f]{64}$/.test(r[0]) ? r[0] : null;
}
var k1, A1 = G((() => {
	k1 = "fide:lastWorkspaceId";
}));
// src/JoinWorkspace.tsx
function j1({ busy: e, setBusy: t, origin: n, onClose: r, onJoined: i }) {
	let a = pu(C1.invites.accept), o = mu(C1.invites.requestVerification), [s, c] = _(""), [l, u] = _(null), [d, f] = _(""), [p, m] = _(!1), [h, g] = _(null);
	async function v(r) {
		if (e) return;
		let c = O1(s.trim(), n);
		if (!c) g(`Paste the full workspace invitation link from ${n}.`);
		else {
			t(!0), g(null);
			try {
				if (r) await o({ token: c }), m(!0), f("");
				else {
					let e = await a(l ? {
						token: c,
						verificationCode: d.trim()
					} : { token: c });
					e.status === "accepted" ? i(e.publicId) : e.status === "verification_required" ? u(e) : g(e.message);
				}
			} catch (e) {
				g(S1(e, r ? "Could not send a verification code." : "Could not join this workspace."));
			}
			t(!1);
		}
	}
	return /* @__PURE__ */ L(dm, {
		title: "Join workspace",
		children: /* @__PURE__ */ R("form", {
			className: "grid grid-cols-1 gap-4 pt-5",
			onSubmit: (e) => {
				e.preventDefault(), v(!(!l || p));
			},
			children: [
				/* @__PURE__ */ L("p", {
					className: "text-muted-foreground",
					children: l ? `Verify ${l.invitedEmail} to join ${l.workspaceName} with your current Fide account.` : "Paste the invitation link from your email to join with your current Fide account."
				}),
				l ? p ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(B, {
					autoFocus: !0,
					required: !0,
					"aria-label": "Verification code",
					placeholder: "Six-digit code",
					inputMode: "numeric",
					autoComplete: "one-time-code",
					pattern: "[0-9]{6}",
					value: d,
					disabled: e,
					onChange: (e) => f(e.target.value)
				}), /* @__PURE__ */ L(P, {
					type: "button",
					variant: "ghost",
					disabled: e,
					onClick: () => void v(!0),
					children: "Resend code"
				})] }) : null : /* @__PURE__ */ L(B, {
					autoFocus: !0,
					required: !0,
					"aria-label": "Invitation link",
					placeholder: "Invitation link",
					value: s,
					disabled: e,
					onChange: (e) => c(e.target.value)
				}),
				h ? /* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-sm text-destructive",
					children: h
				}) : null,
				/* @__PURE__ */ R("div", {
					className: "flex justify-end gap-2",
					children: [/* @__PURE__ */ L(P, {
						type: "button",
						variant: "ghost",
						disabled: e,
						onClick: r,
						children: "Cancel"
					}), /* @__PURE__ */ L(P, {
						type: "submit",
						disabled: e,
						children: l && !p ? "Send code" : "Join workspace"
					})]
				})
			]
		})
	});
}
var M1 = G((() => {
	Vu(), pm(), w1(), A1();
}));
// src/WorkspaceAvatar.tsx
function N1(e) {
	let t = 0;
	for (let n of e) t = n.charCodeAt(0) + ((t << 5) - t);
	return Math.abs(t) % 360;
}
function P1({ seed: e, icon: t, className: n = "size-4" }) {
	let r = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${n}`;
	if (t?.kind === "image") return /* @__PURE__ */ L("img", {
		src: t.url,
		alt: "",
		"aria-hidden": !0,
		className: `${r} object-cover`
	});
	if (t?.kind === "lucide") return /* @__PURE__ */ L("span", {
		"aria-hidden": !0,
		className: `${r} ${F1[t.color]}`,
		style: I1,
		children: /* @__PURE__ */ L(De, {
			icon: t,
			className: "size-[60%]"
		})
	});
	if (t?.kind === "emoji" || t?.kind === "monogram") {
		let e = t.kind === "monogram";
		return /* @__PURE__ */ L("span", {
			"aria-hidden": !0,
			className: `${r} ${e ? F1[t.color] : "bg-muted"}`,
			style: e ? I1 : void 0,
			children: /* @__PURE__ */ L("svg", {
				viewBox: "0 0 16 16",
				className: "size-full select-none",
				children: /* @__PURE__ */ L("text", {
					x: "8",
					y: e ? "10.8" : "11.6",
					textAnchor: "middle",
					fill: "currentColor",
					fontSize: e ? "7.5" : "9",
					fontWeight: e ? "700" : void 0,
					className: e ? "font-mono" : void 0,
					children: e ? t.text : t.emoji
				})
			})
		});
	}
	let i = N1(e);
	return /* @__PURE__ */ L("span", {
		"aria-hidden": !0,
		className: r,
		style: { backgroundImage: `linear-gradient(135deg, oklch(0.35 0.08 ${i}), oklch(0.25 0.05 ${i + 40}))` }
	});
}
var F1, I1, L1 = G((() => {
	F1 = {
		gray: "text-gray-600 dark:text-gray-400",
		red: "text-red-600 dark:text-red-400",
		orange: "text-orange-600 dark:text-orange-400",
		amber: "text-amber-600 dark:text-amber-400",
		yellow: "text-yellow-600 dark:text-yellow-400",
		lime: "text-lime-600 dark:text-lime-400",
		green: "text-green-600 dark:text-green-400",
		emerald: "text-emerald-600 dark:text-emerald-400",
		teal: "text-teal-600 dark:text-teal-400",
		cyan: "text-cyan-600 dark:text-cyan-400",
		sky: "text-sky-600 dark:text-sky-400",
		blue: "text-blue-600 dark:text-blue-400",
		indigo: "text-indigo-600 dark:text-indigo-400",
		violet: "text-violet-600 dark:text-violet-400",
		purple: "text-purple-600 dark:text-purple-400",
		fuchsia: "text-fuchsia-600 dark:text-fuchsia-400",
		pink: "text-pink-600 dark:text-pink-400",
		rose: "text-rose-600 dark:text-rose-400"
	}, I1 = { backgroundColor: "color-mix(in srgb, currentColor 14%, transparent)" };
}));
// src/WorkspaceDetails.tsx
function R1({ workspace: e }) {
	let t = pu(C1.workspaces.rename), n = pu(C1.workspaces.updateSlug), r = e.role === "owner", i = e.publicId;
	return /* @__PURE__ */ R(dm, {
		title: "Workspace details",
		children: [
			/* @__PURE__ */ L(z1, { workspace: e }),
			/* @__PURE__ */ L(B1, {
				editable: r,
				title: "Name",
				label: "Workspace name",
				initialValue: e.name,
				onSubmit: (e) => t({
					workspaceId: i,
					name: e
				})
			}, `name:${e.name}`),
			/* @__PURE__ */ L(B1, {
				editable: r,
				title: "URL",
				description: "Used in fide.work links. Changing it makes links using the old URL stop working.",
				label: "Workspace URL",
				prefix: "https://fide.work/",
				initialValue: e.slug,
				maxLength: 40,
				onSubmit: (e) => n({
					workspaceId: i,
					slug: e
				})
			}, `slug:${e.slug}`),
			r ? null : /* @__PURE__ */ L("p", {
				className: "pt-4 text-muted-foreground",
				children: "Only a workspace owner can change its settings."
			})
		]
	});
}
function z1({ workspace: e }) {
	let t = pu(C1.workspaces.generateIconUploadUrl), r = pu(C1.workspaces.updateIcon), i = g(null), [a, o] = _(!1), [s, c] = _(null), [l, u] = _(null), d = e.icon;
	async function f(e, t, n) {
		c(e), u(null);
		try {
			u(await t());
		} catch (e) {
			u(S1(e, n));
		} finally {
			c(null);
		}
	}
	async function p(n) {
		let i = await t({ workspaceId: e.publicId }), a = await fetch(i, {
			method: "POST",
			headers: { "Content-Type": n.type },
			body: n
		});
		if (!a.ok) throw Error("Upload failed");
		let { storageId: o } = await a.json();
		if (!o) throw Error("Missing storage ID");
		return r({
			workspaceId: e.publicId,
			icon: {
				kind: "image",
				storageId: o
			}
		});
	}
	function m(e) {
		let t = e.target.files?.[0];
		e.target.value = "", t && (U1.has(t.type) ? t.size > H1 ? u("Workspace image must be 2 MB or smaller.") : f("upload", () => p(t), "Could not upload image. Check your connection.") : u("Use a PNG, JPEG, WebP, GIF, or AVIF image."));
	}
	return /* @__PURE__ */ L(fm, {
		title: "Icon",
		error: l,
		control: /* @__PURE__ */ R("div", {
			className: "flex flex-wrap items-center gap-4",
			children: [
				/* @__PURE__ */ L(P1, {
					seed: e.publicId,
					icon: d,
					className: "size-12"
				}),
				/* @__PURE__ */ L("span", {
					className: "min-w-0 flex-1 truncate",
					children: e.name
				}),
				e.role === "owner" ? /* @__PURE__ */ R(b, { children: [/* @__PURE__ */ L(O, {
					render: /* @__PURE__ */ L(um, { disabled: s !== null }),
					children: s ? "Updating…" : "Update icon"
				}), /* @__PURE__ */ R(w, {
					align: "end",
					children: [
						/* @__PURE__ */ L(C, {
							onClick: () => o(!0),
							children: "Choose icon"
						}),
						/* @__PURE__ */ L(C, {
							onClick: () => i.current?.click(),
							children: "Upload image"
						}),
						d ? /* @__PURE__ */ L(C, {
							onClick: () => void f("remove", () => r({
								workspaceId: e.publicId,
								icon: null
							}), "Could not remove the icon. Check your connection."),
							children: "Remove icon"
						}) : null
					]
				})] }) : null,
				/* @__PURE__ */ L("input", {
					ref: i,
					type: "file",
					accept: W1,
					hidden: !0,
					disabled: s !== null || e.role !== "owner",
					onChange: m
				}),
				a ? /* @__PURE__ */ L(n, {
					fallback: null,
					children: /* @__PURE__ */ L(V1, {
						title: "Choose workspace icon",
						open: !0,
						current: d && d.kind !== "image" ? d : null,
						projectName: e.name,
						onOpenChange: o,
						onSelect: (t) => void f("save", () => r({
							workspaceId: e.publicId,
							icon: t
						}), "Could not save the icon. Check your connection.")
					})
				}) : null
			]
		})
	});
}
function B1({ editable: e, title: t, description: n, label: r, initialValue: i, prefix: a, maxLength: o = 80, onSubmit: s }) {
	let c = a ? /* @__PURE__ */ L("span", {
		className: "text-muted-foreground",
		children: a
	}) : null, [l, u] = _(!1), [d, f] = _(!1), [p, m] = _(null);
	async function h(e) {
		e.preventDefault();
		let t = String(new FormData(e.currentTarget).get("value")).trim();
		if (t && !d) {
			f(!0), m(null);
			try {
				await s(t), u(!1);
			} catch (e) {
				m(S1(e, "Could not save. Check your connection."));
			} finally {
				f(!1);
			}
		}
	}
	return /* @__PURE__ */ L(fm, {
		title: t,
		description: l && e ? n : null,
		error: p,
		control: !l || !e ? /* @__PURE__ */ R("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ R("span", {
				dir: "auto",
				children: [c, i]
			}), e ? /* @__PURE__ */ L(um, {
				"aria-label": r,
				onClick: () => u(!0),
				children: "Edit"
			}) : null]
		}) : /* @__PURE__ */ R("form", {
			onSubmit: (e) => void h(e),
			"aria-busy": d,
			className: "flex w-full flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ R("div", {
					className: "flex min-w-0 flex-auto items-center gap-1",
					children: [c, /* @__PURE__ */ L(B, {
						autoFocus: !0,
						className: "min-w-24 flex-1",
						name: "value",
						"aria-label": r,
						defaultValue: i,
						required: !0,
						maxLength: o,
						disabled: d
					})]
				}),
				/* @__PURE__ */ L(um, {
					type: "button",
					disabled: d,
					onClick: () => {
						u(!1), m(null);
					},
					children: "Cancel"
				}),
				/* @__PURE__ */ L(um, {
					type: "submit",
					disabled: d,
					children: d ? "Saving…" : "Save"
				})
			]
		})
	});
}
var V1, H1, U1, W1, G1 = G((() => {
	Vu(), w1(), pm(), L1(), V1 = o(() => (async () => {
		let e = globalThis.__t3PluginHost?.["~/components/settings/ProjectIconPickerDialog"];
		if (typeof e != "function") throw Error("Missing lazy host module ~/components/settings/ProjectIconPickerDialog. Check hostModules and update the frontend.");
		return e();
	})().then((e) => ({ default: e.ProjectIconPickerDialog }))), H1 = 2097152, U1 = /* @__PURE__ */ new Set([
		"image/png",
		"image/jpeg",
		"image/webp",
		"image/gif",
		"image/avif"
	]), W1 = [...U1].join(",");
}));
// src/WorkspaceMembers.tsx
function K1() {
	let { origin: e } = gm();
	if (!e) throw Error("Invitations require a configured Fide origin.");
	return e;
}
function q1(e) {
	let [t, n] = _(!1), [r, i] = _(null);
	async function a(t) {
		n(!0), i(null);
		try {
			await t();
		} catch (t) {
			i(S1(t, e));
		} finally {
			n(!1);
		}
	}
	return {
		busy: t,
		error: r,
		run: a
	};
}
function J1() {
	return /* @__PURE__ */ R("details", {
		className: "py-2 text-sm text-muted-foreground",
		children: [/* @__PURE__ */ L("summary", {
			className: "cursor-pointer text-foreground marker:text-muted-foreground",
			children: "Members can access all current and future Shared environments."
		}), /* @__PURE__ */ R("div", {
			className: "mt-2 space-y-2 pl-4",
			children: [/* @__PURE__ */ L("p", { children: "This includes files and credentials that unrestricted agents can reach. Personal environments stay private." }), /* @__PURE__ */ L("p", { children: "Only someone who verifies the invited email can join. The link works once and expires after 7 days." })]
		})]
	});
}
function Y1({ workspace: e, onSent: t }) {
	let n = K1(), r = mu(C1.invites.sendEmail), [i, a] = _(""), [o, s] = _(!1), [c, l] = _(null);
	if (e.role === "member") return null;
	async function u(c) {
		c.preventDefault();
		let u = i.trim();
		if (u && !o) {
			s(!0), l(null);
			try {
				let { inviteId: i } = await r({
					workspaceId: e.publicId,
					email: u,
					origin: n
				});
				t(i, u), a("");
			} catch (e) {
				l(S1(e, "Could not send the invite email. Check your connection."));
			} finally {
				s(!1);
			}
		}
	}
	return /* @__PURE__ */ R("section", {
		"aria-labelledby": "invite-member-heading",
		className: "space-y-4 py-5",
		children: [/* @__PURE__ */ L("div", {
			className: "flex items-center justify-between gap-3",
			children: /* @__PURE__ */ L("h2", {
				id: "invite-member-heading",
				className: "text-sm font-medium",
				children: "Invite member"
			})
		}), /* @__PURE__ */ R("form", {
			onSubmit: (e) => void u(e),
			"aria-busy": o,
			className: "space-y-3",
			children: [/* @__PURE__ */ R("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ L(Oe, {
					htmlFor: "invite-member-email",
					children: "Email address"
				}), /* @__PURE__ */ R("div", {
					className: "flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ L(B, {
						id: "invite-member-email",
						type: "email",
						required: !0,
						autoFocus: !0,
						placeholder: "name@company.com",
						value: i,
						disabled: o,
						onChange: (e) => a(e.target.value)
					}), /* @__PURE__ */ L(P, {
						type: "submit",
						disabled: o || !i.trim(),
						children: o ? "Sending…" : "Send invite"
					})]
				})]
			}), c ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-xs text-destructive",
				children: c
			}) : null]
		})]
	});
}
function X1({ workspace: e }) {
	let t = e.publicId, n = gm().session.user?.email, r = fu(C1.members.list, { workspaceId: t }), i = e.role !== "member", [a, o] = _(!1), [s, c] = _(null), [l, u] = _(null);
	d(() => {
		if (!l) return;
		let e = window.setTimeout(() => u(null), 3e3);
		return () => window.clearTimeout(e);
	}, [l]);
	function f(e, t) {
		c(null), o(!1), u({
			id: e,
			email: t
		});
	}
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(dm, {
			title: "Members",
			headerAction: i ? /* @__PURE__ */ L(um, {
				type: "button",
				"aria-expanded": a,
				onClick: () => {
					c(null), o(!a);
				},
				children: a ? "Cancel" : "Invite member"
			}) : null,
			children: [
				i && a ? /* @__PURE__ */ L(Y1, {
					workspace: e,
					onSent: f
				}) : null,
				s ? /* @__PURE__ */ R("details", {
					className: "px-4 py-2.5 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ L("summary", {
						className: "cursor-pointer hover:text-foreground",
						children: `Removed ${s}. Review access`
					}), /* @__PURE__ */ L("p", {
						className: "mt-2",
						children: "Existing sessions may remain active for up to an hour. Rotate any credentials the former member could access."
					})]
				}) : null,
				r === void 0 ? /* @__PURE__ */ L(fm, { title: "Loading members…" }) : r.map((r) => /* @__PURE__ */ L(Z1, {
					workspaceId: t,
					member: r,
					you: r.email === n,
					actorRole: e.role,
					onRemoved: (e) => {
						u(null), c(e);
					}
				}, r.userId))
			]
		}),
		/* @__PURE__ */ L("span", {
			className: "sr-only",
			role: "status",
			children: l ? `Invite sent to ${l.email}.` : s ? `Removed ${s}.` : null
		}),
		i ? /* @__PURE__ */ L(Q1, {
			workspaceId: t,
			members: r ?? [],
			inviting: a,
			highlightedId: l?.id,
			onSent: f
		}) : null
	] });
}
function Z1({ workspaceId: e, member: t, you: n, actorRole: r, onRemoved: i }) {
	let [a, o] = _(!1), s = pu(C1.members.remove), c = pu(C1.members.leave), { busy: l, error: u, run: d } = q1("Could not update members. Check your connection."), f = pu(C1.members.setMemberRole), p = t.role === "owner" ? "Owner" : t.role === "admin" ? "Admin" : "Member", m = !n && (r === "owner" || r === "admin" && t.role === "member"), h = !n && r === "owner" && t.role !== "owner";
	return /* @__PURE__ */ L(fm, {
		title: n ? `${t.name} (you)` : t.name,
		description: `${t.email} · ${p}`,
		error: u,
		control: n || m || h ? /* @__PURE__ */ R("div", {
			className: "flex flex-wrap justify-end gap-4",
			children: [
				h && !a ? /* @__PURE__ */ L(um, {
					disabled: l,
					onClick: () => void d(() => f({
						workspaceId: e,
						userId: t.userId,
						role: t.role === "admin" ? "member" : "admin"
					})),
					children: t.role === "admin" ? "Demote to Member" : "Promote to Admin"
				}) : null,
				a ? /* @__PURE__ */ L(P, {
					variant: "ghost",
					disabled: l,
					onClick: () => o(!1),
					children: "Cancel"
				}) : null,
				n || m ? /* @__PURE__ */ L(um, {
					disabled: l,
					onClick: () => {
						a ? d(async () => {
							n ? await c({ workspaceId: e }) : (await s({
								workspaceId: e,
								userId: t.userId
							}), i(t.name));
						}) : o(!0);
					},
					children: a ? n ? "Confirm leave" : "Confirm removal" : n ? "Leave" : "Remove"
				}) : null
			]
		}) : null
	});
}
function Q1({ workspaceId: e, members: t, inviting: n, highlightedId: r, onSent: i }) {
	let a = fu(C1.invites.list, { workspaceId: e });
	return a?.length ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(J1, {}), /* @__PURE__ */ L(dm, {
		title: "Pending invitations",
		children: a.map((n) => {
			let a = t.find(({ userId: e }) => e === n.createdByUserId)?.name ?? "a former member", o = new Intl.DateTimeFormat().format(n.createdAt), s = new Intl.DateTimeFormat().format(n.expiresAt);
			return /* @__PURE__ */ L($1, {
				highlighted: n.id === r,
				onSent: i,
				workspaceId: e,
				inviteId: n.id,
				email: n.email,
				token: n.token,
				description: `Sent ${o} by ${a} · Expires ${s}`
			}, n.id);
		})
	})] }) : n ? /* @__PURE__ */ L(J1, {}) : null;
}
function $1({ workspaceId: e, inviteId: t, email: n, token: r, description: i, highlighted: a, onSent: o }) {
	let s = K1(), c = pu(C1.invites.revoke), l = mu(C1.invites.sendEmail), { busy: u, error: f, run: p } = q1("Could not update the invitation. Check your connection."), m = g(null);
	d(() => {
		a && m.current?.scrollIntoView({ block: "nearest" });
	}, [a]);
	let [h, v] = _(!1), [y, b] = _(null), x = g(null);
	d(() => () => {
		x.current !== null && window.clearTimeout(x.current);
	}, []);
	async function S() {
		b(null);
		let e = `${s.replace(/\/+$/, "")}/?fideInvite=${encodeURIComponent(r)}`;
		try {
			await navigator.clipboard.writeText(e), v(!0), x.current !== null && window.clearTimeout(x.current), x.current = window.setTimeout(() => {
				v(!1), x.current = null;
			}, 2e3);
		} catch {
			b("Could not copy the invite link.");
		}
	}
	return /* @__PURE__ */ L("div", {
		ref: m,
		className: `scroll-my-3 first:rounded-t-xl last:rounded-b-xl motion-safe:transition-shadow motion-safe:duration-500 ${a ? "ring-2 ring-inset ring-primary/70" : ""}`,
		children: /* @__PURE__ */ L(fm, {
			title: n,
			description: i,
			error: f ?? y,
			control: /* @__PURE__ */ R("div", {
				className: "flex flex-wrap justify-end gap-4",
				children: [
					/* @__PURE__ */ L(um, {
						disabled: u,
						onClick: () => void S(),
						children: h ? "Copied" : "Copy link"
					}),
					/* @__PURE__ */ L(um, {
						disabled: u,
						onClick: () => void p(async () => {
							o((await l({
								workspaceId: e,
								email: n,
								origin: s
							})).inviteId, n);
						}),
						children: "Resend"
					}),
					/* @__PURE__ */ L(um, {
						disabled: u,
						onClick: () => void p(() => c({
							workspaceId: e,
							inviteId: t
						})),
						children: "Cancel"
					})
				]
			})
		})
	});
}
var e0 = G((() => {
	Vu(), w1(), xm(), pm();
}));
// src/approval.ts
function t0(e) {
	return /^[a-f0-9]{64}$/.test(e) ? (e.slice(0, 4) + "-" + e.slice(4, 8)).toUpperCase() : null;
}
function n0(e, t) {
	if (!t0(t)) throw Error("Invalid Fide sign-in request.");
	let n = new URL("/connect/device", e);
	if (n.protocol !== "https:") throw Error("Fide sign-in requires an HTTPS origin.");
	return n.searchParams.set("frontend", t), n.href;
}
// src/useFideDesktopSignIn.ts
function r0() {
	let { auth: e, origin: t, session: n, signOut: r } = gm(), [i, a] = _(""), [o, s] = _(null), [c, l] = _(!1), u = g(null);
	d(() => () => u.current?.abort(), []);
	let f = async (e) => {
		try {
			a(""), await k().shell.openExternal(e);
		} catch {
			a("Could not open your browser. Try opening it again.");
		}
	};
	return {
		approval: o,
		busy: c,
		error: i,
		start: async () => {
			if (!e || !t || u.current) return;
			let r = new AbortController();
			u.current = r;
			let { signal: i } = r;
			l(!0), a("");
			try {
				let { data: r } = await e.$fetch("/frontend/start", {
					method: "POST",
					body: {},
					signal: i
				});
				i.throwIfAborted();
				let o = r && t0(r.requestId);
				if (!r?.secret || !o) throw Error("Could not start Fide sign-in. Try again.");
				let c = n0(t, r.requestId);
				for (s({
					code: o,
					url: c
				}), await f(c);;) {
					await new Promise((e) => setTimeout(e, 3e3)), i.throwIfAborted();
					let t = await e.$fetch("/frontend/poll", {
						method: "POST",
						body: { secret: r.secret },
						signal: i
					});
					switch (i.throwIfAborted(), t.data?.status) {
						case "pending": continue;
						case "denied": throw Error("Fide sign-in was denied.");
						case "expired": throw Error("Fide sign-in expired. Start again.");
						case "approved":
							a(""), s(null), await n.refetch();
							return;
						default: throw Error("Could not check Fide sign-in. Try again.");
					}
				}
			} catch (e) {
				i.aborted || a(e instanceof Error ? e.message : "Could not sign in.");
			} finally {
				u.current === r && (u.current = null, s(null), l(!1));
			}
		},
		cancel: () => {
			u.current?.abort(), u.current = null, l(!1), s(null), a("");
		},
		openBrowser: f,
		signOut: async () => {
			l(!0), a("");
			try {
				let e = await r();
				if (e.error) throw e.error;
			} catch {
				a("Signed out locally. Could not confirm revocation with Fide.");
			} finally {
				l(!1);
			}
		}
	};
}
var i0 = G((() => {
	xm();
})), a0 = /* @__PURE__ */ ei({
	FideAccountSignIn: () => c0,
	default: () => o0
});
function o0() {
	let { configured: e } = gm();
	return e ? /* @__PURE__ */ L(s0, {}) : /* @__PURE__ */ L("p", {
		role: "alert",
		className: "text-xs",
		children: "Set VITE_HOSTED_APP_URL to the Fide HTTPS origin to sign in."
	});
}
function s0() {
	let { session: e } = gm();
	return /* @__PURE__ */ R("div", {
		className: "grid grid-cols-1 gap-1 text-xs",
		children: [/* @__PURE__ */ L(E0, { fullWidth: !0 }), e.error ? /* @__PURE__ */ L("p", {
			className: "px-2 text-destructive",
			role: "alert",
			children: "Could not load the Fide session."
		}) : null]
	});
}
function c0() {
	let { session: e } = gm(), { approval: t, busy: n, error: r, start: i, cancel: a, openBrowser: o } = r0();
	return /* @__PURE__ */ R("div", {
		className: "grid grid-cols-1 gap-1 text-xs",
		children: [t ? /* @__PURE__ */ R("div", {
			className: "grid gap-2 p-2 text-center",
			children: [
				/* @__PURE__ */ L("p", {
					role: "status",
					children: "Approve in your browser only if the codes match."
				}),
				/* @__PURE__ */ L("strong", {
					className: "font-mono text-lg",
					children: t.code
				}),
				/* @__PURE__ */ L(P, {
					variant: "outline",
					size: "sm",
					onClick: () => void o(t.url),
					children: "Open browser again"
				}),
				/* @__PURE__ */ L(P, {
					variant: "ghost",
					size: "sm",
					onClick: a,
					children: "Cancel"
				})
			]
		}) : /* @__PURE__ */ L(On, { children: /* @__PURE__ */ L(An, { children: /* @__PURE__ */ R(kn, {
			disabled: n || e.isPending,
			onClick: () => void i(),
			children: [/* @__PURE__ */ L(Va, {}), /* @__PURE__ */ L("span", { children: n ? "Signing in…" : "Sign in with Fide" })]
		}) }) }), r || e.error ? /* @__PURE__ */ L("p", {
			className: "px-2 text-destructive",
			role: "alert",
			children: r || "Could not load the Fide session."
		}) : null]
	});
}
var l0 = G((() => {
	J(), k0(), xm(), i0();
}));
// src/FideManagementDialog.tsx
function u0({ workspaces: e, activeId: t, showBackChevron: n = !1, disabled: r, selectWorkspace: i }) {
	return e.map((e) => /* @__PURE__ */ R(C, {
		className: "group/workspace",
		disabled: r,
		onClick: () => i(e.publicId),
		children: [
			n && e.publicId !== t ? /* @__PURE__ */ R("span", {
				className: "-me-2 flex w-0 shrink-0 items-center overflow-hidden opacity-0 transition-[width,opacity] duration-150 ease-out group-hover/workspace:w-5 group-hover/workspace:opacity-100 motion-reduce:transition-none",
				children: [/* @__PURE__ */ L("span", {
					className: "sr-only",
					children: "Switch workspace and close dialog"
				}), /* @__PURE__ */ L(Wi, {
					"aria-hidden": !0,
					className: "size-3.5 shrink-0 text-muted-foreground"
				})]
			}) : null,
			/* @__PURE__ */ L(P1, {
				seed: e.publicId,
				icon: e.icon,
				className: "size-4 shrink-0"
			}),
			/* @__PURE__ */ L("span", {
				className: "truncate",
				children: e.name
			}),
			e.publicId === t ? /* @__PURE__ */ L(Ri, { className: "ms-auto size-3.5 shrink-0" }) : null
		]
	}, e.publicId));
}
function d0({ className: e }) {
	return /* @__PURE__ */ R("svg", {
		className: e,
		"aria-hidden": "true",
		viewBox: "-2 -2 114 114",
		width: "1.125em",
		height: "1.125em",
		fill: "currentColor",
		children: [
			/* @__PURE__ */ L("rect", {
				width: "26",
				height: "110",
				rx: "13"
			}),
			/* @__PURE__ */ L("rect", {
				x: "42",
				width: "68",
				height: "26",
				rx: "13"
			}),
			/* @__PURE__ */ L("circle", {
				cx: "55",
				cy: "55",
				r: "13"
			})
		]
	});
}
function f0() {
	return /* @__PURE__ */ R("span", {
		className: "inline-flex items-center gap-1 text-base font-bold tracking-tight",
		children: [/* @__PURE__ */ L(ue, {
			"aria-label": "T3",
			className: "h-[1cap] w-auto"
		}), " Code"]
	});
}
function p0() {
	return /* @__PURE__ */ R("span", {
		className: "inline-flex items-center gap-2 font-bold leading-none tracking-tight",
		children: [/* @__PURE__ */ L(d0, {}), "Fide"]
	});
}
function m0({ submenu: e = !1, disabled: t, onSelect: n }) {
	let r = {
		"aria-label": "Add workspace",
		disabled: t,
		render: /* @__PURE__ */ L(P, {
			variant: "ghost",
			size: "icon-xs"
		}),
		children: /* @__PURE__ */ L(no, { className: "size-3.5" })
	}, i = /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R(C, {
		onClick: () => n("create"),
		children: [/* @__PURE__ */ L(no, {}), "Create workspace…"]
	}), /* @__PURE__ */ R(C, {
		onClick: () => n("join"),
		children: [/* @__PURE__ */ L(Go, {}), "Join workspace…"]
	})] });
	return e ? /* @__PURE__ */ R(E, { children: [/* @__PURE__ */ L(M.SubmenuTrigger, {
		...r,
		nativeButton: !0,
		openOnHover: !1
	}), /* @__PURE__ */ L(D, { children: i })] }) : /* @__PURE__ */ R(b, { children: [/* @__PURE__ */ L(O, { ...r }), /* @__PURE__ */ L(w, {
		align: "end",
		children: i
	})] });
}
function h0(e) {
	let { convexConfigured: t } = gm(), n = t ? rm() : null, r = /* @__PURE__ */ L(g0, { ...e });
	return n ? /* @__PURE__ */ L(Su, {
		client: n,
		children: r
	}) : r;
}
function g0({ initialPage: e = "account", open: t, onClose: r }) {
	let [i, a] = _(!1), o = (t) => /* @__PURE__ */ L(_0, {
		initialPage: e,
		busy: i,
		setBusy: a,
		t3: t,
		onClose: r
	});
	return /* @__PURE__ */ L(ve, {
		open: t,
		onOpenChange: (e) => {
			!e && !i && r();
		},
		children: /* @__PURE__ */ L(we, {
			bottomStickOnMobile: !1,
			className: "h-[min(704px,calc(100dvh-2rem))] max-w-[880px] overflow-hidden [&>button]:end-3 [&>button]:top-3",
			children: t ? /* @__PURE__ */ L(n, {
				fallback: /* @__PURE__ */ L("p", {
					className: "p-6",
					role: "status",
					children: "Loading…"
				}),
				children: le() ? /* @__PURE__ */ L(g1, { children: o }) : o()
			}) : null
		})
	});
}
function _0({ t3: e, onClose: t, initialPage: r, busy: i, setBusy: a }) {
	let { origin: o, session: s, workspace: c, workspaces: l, selectWorkspace: u, isAuthenticated: d, isAuthLoading: f, convexConfigured: p } = gm(), m = [
		{
			id: "account",
			label: "Profile",
			icon: /* @__PURE__ */ L($i, {})
		},
		{
			id: "details",
			label: "Workspace details",
			icon: /* @__PURE__ */ L(ka, {})
		},
		{
			id: "members",
			label: "Members",
			icon: /* @__PURE__ */ L(Jo, {})
		},
		{
			id: "tools",
			label: "Tools",
			icon: /* @__PURE__ */ L(rs, {})
		}
	], [h, g] = _(r), v = Sm(h, s.id, c?.publicId, e?.userId), y = e?.pages.find((e) => e.id === h), x = e ? /* @__PURE__ */ L(P, {
		variant: "ghost",
		size: "sm",
		disabled: e.loading,
		onClick: () => {
			t(), e.signIn();
		},
		children: e.loading ? "Loading…" : e.failed ? "Retry T3 Connect" : "Sign in to T3 Connect"
	}) : null;
	function S({ id: e, label: t, icon: n }) {
		return /* @__PURE__ */ L(A, {
			active: h === e,
			icon: n,
			label: t,
			onSelect: () => g(e)
		}, e);
	}
	return /* @__PURE__ */ R("div", {
		className: "flex min-h-0 flex-1 flex-col overflow-y-auto bg-background text-sm md:flex-row",
		children: [/* @__PURE__ */ R("div", {
			className: "shrink-0 bg-foreground/[0.025] px-3 py-4 md:w-[220px] md:overflow-y-auto md:pt-7",
			children: [/* @__PURE__ */ R("div", {
				className: "sr-only",
				children: [/* @__PURE__ */ L(Te, { children: "Account" }), /* @__PURE__ */ L(be, { children: "Manage your account and workspaces." })]
			}), /* @__PURE__ */ R("nav", {
				inert: i,
				"aria-label": "Manage account",
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ R("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ L("div", {
						className: "px-3 pb-2 pe-8 md:pe-3",
						children: /* @__PURE__ */ L("h3", {
							className: "flex items-center text-base",
							children: /* @__PURE__ */ L(p0, {})
						})
					}), s.user ? /* @__PURE__ */ R(I, { children: [S(m[0]), /* @__PURE__ */ R("div", {
						className: "flex flex-col gap-2 pt-2",
						children: [
							/* @__PURE__ */ R("div", {
								className: "flex items-center justify-between ps-3 pe-1 text-xs font-medium text-muted-foreground",
								children: [/* @__PURE__ */ L("span", { children: "Workspace" }), /* @__PURE__ */ L(m0, {
									disabled: !d || !l,
									onSelect: g
								})]
							}),
							c ? /* @__PURE__ */ R(b, { children: [/* @__PURE__ */ R(O, {
								"aria-label": "Switch workspace",
								render: /* @__PURE__ */ L(P, {
									variant: "outline",
									className: "w-full min-w-0"
								}),
								children: [
									/* @__PURE__ */ L(P1, {
										seed: c.publicId,
										icon: c.icon,
										className: "size-5"
									}),
									/* @__PURE__ */ L("span", {
										className: "min-w-0 flex-1 truncate text-start",
										children: c.name
									}),
									/* @__PURE__ */ L(Xi, { className: "size-3.5 shrink-0 text-muted-foreground" })
								]
							}), /* @__PURE__ */ L(w, {
								align: "start",
								className: "w-60",
								children: l ? /* @__PURE__ */ L(u0, {
									workspaces: l,
									activeId: c.publicId,
									selectWorkspace: (e) => {
										u(e), (h === "create" || h === "join") && g("details");
									}
								}) : null
							})] }) : null,
							c ? /* @__PURE__ */ L("div", {
								className: "flex flex-wrap gap-0.5 md:flex-col",
								children: m.slice(1).map(S)
							}) : null
						]
					})] }) : S({
						id: "account",
						label: "Sign in with Fide",
						icon: /* @__PURE__ */ L($i, {})
					})]
				}), e ? /* @__PURE__ */ R("div", {
					className: "flex flex-col gap-1 border-t pt-4",
					children: [/* @__PURE__ */ L("div", {
						className: "px-3 pb-2",
						children: /* @__PURE__ */ L("h3", {
							className: "flex items-center",
							children: /* @__PURE__ */ L(f0, {})
						})
					}), /* @__PURE__ */ L("div", {
						className: "flex flex-wrap gap-0.5 md:flex-col",
						children: e.pages.length ? e.pages.map(S) : x
					})]
				}) : null]
			})]
		}), /* @__PURE__ */ L("div", {
			className: "min-w-0 flex-1 space-y-6 bg-background p-5 md:min-h-0 md:overflow-y-auto md:overscroll-contain md:rounded-s-xl md:p-8",
			children: /* @__PURE__ */ L(_e, {
				fallback: /* @__PURE__ */ L("p", {
					role: "alert",
					children: "Could not load account settings. Check your access and reopen settings."
				}),
				children: /* @__PURE__ */ L(n, {
					fallback: /* @__PURE__ */ L("p", {
						role: "status",
						children: "Loading…"
					}),
					children: v.fide ? s.user ? o ? p ? f ? /* @__PURE__ */ L("p", {
						role: "status",
						children: "Connecting to Fide…"
					}) : d ? h === "account" ? /* @__PURE__ */ L(v0, {}) : l ? h === "join" ? /* @__PURE__ */ L(j1, {
						origin: o,
						busy: i,
						setBusy: a,
						onClose: () => g("account"),
						onJoined: (e) => {
							u(e), g("details");
						}
					}) : h === "create" || !c ? /* @__PURE__ */ L(y0, {
						busy: i,
						setBusy: a,
						onClose: () => g("account"),
						onCreated: () => g("details")
					}) : h === "tools" ? /* @__PURE__ */ L(_1, {
						workspace: c,
						onClose: t
					}) : L(h === "members" ? X1 : R1, { workspace: c }) : /* @__PURE__ */ L("p", {
						role: "status",
						children: "Loading workspaces…"
					}) : /* @__PURE__ */ L("p", {
						role: "alert",
						children: "Could not connect to Fide. Check your connection and sign in again."
					}) : /* @__PURE__ */ L("p", {
						role: "alert",
						children: "Fide settings require VITE_CONVEX_URL."
					}) : /* @__PURE__ */ L("p", {
						role: "alert",
						children: "Set VITE_HOSTED_APP_URL to the Fide HTTPS origin to sign in."
					}) : /* @__PURE__ */ L(b0, {}) : y?.content ?? x
				})
			})
		}, v.key)]
	});
}
function v0() {
	let { session: e } = gm(), t = fu(C1.auth.linkedSocialProviders, {});
	return /* @__PURE__ */ R(dm, {
		title: "My account",
		children: [/* @__PURE__ */ L(fm, {
			title: "Signed in as",
			control: /* @__PURE__ */ L(re, {
				value: e.user?.email,
				ariaLabel: "Toggle account email visibility",
				revealTooltip: "Click to reveal email",
				hideTooltip: "Click to hide email",
				className: "max-w-full truncate"
			})
		}), /* @__PURE__ */ L(fm, {
			title: "Connected accounts",
			control: t === void 0 ? /* @__PURE__ */ L("span", {
				role: "status",
				children: "Loading…"
			}) : t.length === 0 ? /* @__PURE__ */ L("span", {
				className: "text-muted-foreground",
				children: "No social accounts linked"
			}) : /* @__PURE__ */ L("ul", {
				className: "space-y-3",
				children: t.map((e) => {
					let { name: t, Icon: n } = x0[e];
					return /* @__PURE__ */ R("li", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ L(n, { className: "size-4" }), t]
					}, e);
				})
			})
		})]
	});
}
function y0({ busy: e, setBusy: t, onClose: n, onCreated: r }) {
	let { createWorkspace: i } = gm(), [a, o] = _(""), [s, c] = _("");
	async function l() {
		if (!e && a.trim()) {
			t(!0), c("");
			try {
				await i(a.trim()), r();
			} catch (e) {
				c(S1(e, "Could not create workspace."));
			}
			t(!1);
		}
	}
	return /* @__PURE__ */ L(dm, {
		title: "Create workspace",
		children: /* @__PURE__ */ R("form", {
			className: "grid grid-cols-1 gap-4 pt-5",
			onSubmit: (e) => {
				e.preventDefault(), l();
			},
			children: [
				/* @__PURE__ */ L("p", {
					className: "text-muted-foreground",
					children: "Create a shared Fide workspace for your team."
				}),
				/* @__PURE__ */ L(B, {
					autoFocus: !0,
					required: !0,
					"aria-label": "Workspace name",
					placeholder: "Workspace name",
					value: a,
					onChange: (e) => o(e.currentTarget.value),
					disabled: e,
					maxLength: 80
				}),
				s ? /* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-sm text-destructive",
					children: s
				}) : null,
				/* @__PURE__ */ R("div", {
					className: "flex justify-end gap-2",
					children: [/* @__PURE__ */ L(P, {
						type: "button",
						variant: "ghost",
						disabled: e,
						onClick: n,
						children: "Cancel"
					}), /* @__PURE__ */ L(P, {
						type: "submit",
						disabled: e || !a.trim(),
						children: e ? "Creating…" : "Create"
					})]
				})
			]
		})
	});
}
var b0, x0, S0 = G((() => {
	J(), Vu(), lm(), pm(), xm(), v1(), M1(), w1(), L1(), G1(), e0(), b0 = o(() => Promise.resolve().then(() => (l0(), a0)).then((e) => ({ default: e.FideAccountSignIn }))), x0 = {
		github: {
			name: "GitHub",
			Icon: te
		},
		google: {
			name: "Google",
			Icon: ne
		},
		apple: {
			name: "Apple",
			Icon: ee
		}
	};
}));
// src/AccountMenuRow.tsx
function C0({ account: e, onManage: t, onSignOut: n, busy: r = !1 }) {
	let i = e === "Fide", a = i ? "Manage Fide account" : "Manage T3 account", o = i ? "Sign out of Fide" : "Sign out of T3 Code";
	async function s() {
		await k().dialogs.confirm(i ? "Sign out of Fide?" : "Sign out of T3 Code?", { initialFocus: "cancel" }) && await n();
	}
	return /* @__PURE__ */ R("div", {
		className: "group/account flex items-center gap-1",
		children: [/* @__PURE__ */ R(C, {
			className: "min-w-0 flex-1",
			"aria-label": a,
			label: e,
			onClick: t,
			children: [i ? /* @__PURE__ */ L("span", {
				className: "flex items-center text-base",
				children: /* @__PURE__ */ L(p0, {})
			}) : /* @__PURE__ */ L(f0, {}), /* @__PURE__ */ L("span", {
				className: `ms-auto text-xs text-muted-foreground ${w0}`,
				children: "Manage"
			})]
		}), /* @__PURE__ */ L(C, {
			"aria-label": o,
			title: o,
			label: o,
			disabled: r,
			onClick: () => void s(),
			children: /* @__PURE__ */ L(Wa, { className: `size-3.5 ${w0}` })
		})]
	});
}
var w0, T0 = G((() => {
	J(), S0(), w0 = "opacity-0 transition-opacity duration-150 group-hover/account:opacity-100 group-focus-within/account:opacity-100 pointer-coarse:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none";
}));
// src/FideAccountMenu.tsx
function E0(e) {
	let { configured: t } = gm();
	return t ? /* @__PURE__ */ L(D0, { ...e }) : null;
}
function D0({ fullWidth: e, disabled: t = !1, beforeLeaveWorkspace: r, onLeaveWorkspace: i }) {
	let { convexConfigured: a, session: o, isAuthenticated: s, workspaces: c, workspace: l, selectWorkspace: u } = gm(), d = r0(), [f, p] = _(null), m = l?.name ?? "Workspaces";
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(b, { children: [/* @__PURE__ */ R(O, {
			disabled: t,
			render: /* @__PURE__ */ L(P, {
				"aria-label": "Workspaces",
				variant: "outline",
				size: "sm",
				className: ke("relative z-10 inline-flex min-w-0 shrink items-center [-webkit-app-region:no-drag]", e ? "w-full" : "max-w-72")
			}),
			children: [
				l ? /* @__PURE__ */ L(P1, {
					seed: l.publicId,
					icon: l.icon,
					className: "size-4 shrink-0"
				}) : /* @__PURE__ */ L(ka, { className: "size-3.5 shrink-0 opacity-80" }),
				/* @__PURE__ */ L("span", {
					className: ke("min-w-0 truncate", e && "flex-1 text-start"),
					children: m
				}),
				/* @__PURE__ */ L(Vi, {
					"aria-hidden": !0,
					strokeWidth: 1.75,
					className: "-me-0.5 size-3.5 shrink-0 text-muted-foreground opacity-70"
				})
			]
		}), /* @__PURE__ */ R(w, {
			align: "start",
			side: i ? "top" : "bottom",
			className: O0,
			children: [o.user ? /* @__PURE__ */ R(I, { children: [
				/* @__PURE__ */ R(x, { children: [/* @__PURE__ */ R("div", {
					className: "flex items-center justify-between pe-1",
					children: [/* @__PURE__ */ L(S, { children: "Workspaces" }), /* @__PURE__ */ L(m0, {
						submenu: !0,
						disabled: d.busy || !s || !c,
						onSelect: p
					})]
				}), c && c.length > 0 ? /* @__PURE__ */ L(u0, {
					workspaces: c,
					activeId: l?.publicId,
					disabled: d.busy,
					showBackChevron: !!i,
					selectWorkspace: async (e) => {
						e !== l?.publicId && (!r || await r()) && (u(e), i?.());
					}
				}) : /* @__PURE__ */ L(C, {
					disabled: !0,
					children: /* @__PURE__ */ L("span", {
						className: "text-muted-foreground",
						children: a ? s && c ? "No workspaces yet" : "Loading…" : "Restart dev server for VITE_CONVEX_URL"
					})
				})] }),
				/* @__PURE__ */ L(T, {}),
				/* @__PURE__ */ L(C0, {
					account: "Fide",
					onManage: () => p("account"),
					onSignOut: d.signOut,
					busy: d.busy
				})
			] }) : /* @__PURE__ */ R(C, {
				disabled: d.busy || o.isPending,
				onClick: () => void d.start(),
				children: [/* @__PURE__ */ L(Va, {}), /* @__PURE__ */ L("span", { children: d.busy ? "Signing in…" : "Sign in with Fide" })]
			}), le() ? /* @__PURE__ */ L(n, {
				fallback: /* @__PURE__ */ L(C, {
					disabled: !0,
					"aria-busy": "true",
					children: /* @__PURE__ */ L(f0, {})
				}),
				children: /* @__PURE__ */ L(h1, { onManage: () => p("t3-profile") })
			}) : null]
		})] }),
		/* @__PURE__ */ L(ve, {
			open: !!(d.approval || d.error),
			onOpenChange: (e) => {
				e || d.cancel();
			},
			children: /* @__PURE__ */ R(we, {
				className: "max-w-sm",
				children: [
					/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "Sign in with Fide" }), /* @__PURE__ */ L(be, { children: "Approve in your browser only if the codes match." })] }),
					/* @__PURE__ */ L(Ce, { children: /* @__PURE__ */ R("div", {
						className: "grid gap-3 text-center",
						children: [d.approval ? /* @__PURE__ */ L("strong", {
							className: "font-mono text-2xl tracking-wider",
							children: d.approval.code
						}) : null, d.error ? /* @__PURE__ */ L("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: d.error
						}) : null]
					}) }),
					/* @__PURE__ */ R(xe, { children: [d.approval ? /* @__PURE__ */ L(P, {
						variant: "outline",
						onClick: () => void d.openBrowser(d.approval.url),
						children: "Open browser again"
					}) : null, /* @__PURE__ */ L(P, {
						variant: "ghost",
						onClick: d.cancel,
						children: "Cancel"
					})] })
				]
			})
		}),
		/* @__PURE__ */ L(h0, {
			open: f !== null,
			initialPage: f ?? "account",
			onClose: () => p(null)
		})
	] });
}
var O0, k0 = G((() => {
	T0(), J(), xm(), i0(), L1(), S0(), v1(), O0 = "w-60 [--popover:var(--background)]";
}));
// src/useSidebarSelectors.ts
function A0() {
	let { catalog: e } = Fe();
	return Ie(`frontend.plugins.fide.sidebar.${e?.installation}`, !0, V.Boolean);
}
function j0() {
	let { catalog: e } = Fe();
	return Ie(`frontend.plugins.fide.settingsSidebar.${e?.installation}`, !0, V.Boolean);
}
// src/FidePluginSettings.tsx
k0();
function M0() {
	let [e] = A0();
	return e ? /* @__PURE__ */ L(E0, { fullWidth: !0 }) : null;
}
function N0() {
	let [e, t] = A0(), [n, r] = j0();
	return /* @__PURE__ */ R("div", {
		className: "space-y-4 text-sm",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ R("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ L("p", {
						className: "font-medium",
						children: "Show workspace selector in main sidebar"
					}), /* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: "Sign in or switch workspaces at the bottom of the main sidebar. Hiding the selector keeps you signed in."
					})]
				}), /* @__PURE__ */ L(y, {
					"aria-label": "Show workspace selector in main sidebar",
					checked: e,
					onCheckedChange: t
				})]
			}),
			/* @__PURE__ */ R("div", {
				className: "flex items-center justify-between gap-4 border-t border-border/50 pt-4",
				children: [/* @__PURE__ */ R("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ L("p", {
						className: "font-medium",
						children: "Show workspace selector in Settings sidebar"
					}), /* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: "Replace T3’s account controls in the Settings sidebar with the Fide workspace selector."
					})]
				}), /* @__PURE__ */ L(y, {
					"aria-label": "Show workspace selector in Settings sidebar",
					checked: n,
					onCheckedChange: r
				})]
			}),
			!e && !n && /* @__PURE__ */ L("p", {
				className: "border-t border-border/50 pt-3 text-xs text-muted-foreground",
				children: "Both sidebar selectors are hidden. Turn either switch back on to sign in or switch Fide workspaces from a sidebar."
			})
		]
	});
}
// src/workspaceProjects.ts
var P0 = "fide-workspace-project:";
function F0(e) {
	return `${e.environmentId}:${e.id}`;
}
function I0(e) {
	if (e.isScratch) return null;
	let t = F0(e), n = e.repositoryIdentity ? He(e.repositoryIdentity) : null;
	return n && !n.includes("\0") ? {
		key: n,
		kind: "repository",
		localKey: t,
		label: (Ve(e.repositoryIdentity) ?? e.repositoryIdentity.name ?? e.title).trim() || e.title
	} : {
		key: t,
		kind: "local",
		localKey: t,
		label: e.title
	};
}
function L0(e) {
	if (e.isScratch) return null;
	let t = e.memberProjects.map((e) => I0(e)).filter((e) => e !== null);
	if (t.length === 0) return null;
	let n = t.find((e) => e.kind === "repository") ?? t[0], r = /* @__PURE__ */ new Set([n.key]);
	for (let e of t) r.add(e.key), r.add(e.localKey);
	return {
		key: n.key,
		kind: n.kind,
		label: n.kind === "repository" ? n.label : e.displayName || n.label,
		matchKeys: r
	};
}
function R0(e, t) {
	let n = L0(e), r = /* @__PURE__ */ new Set();
	if (!n) return r;
	for (let e of t) n.matchKeys.has(e.projectKey) && r.add(e.workspacePublicId);
	return r;
}
function z0(e, t) {
	if (t.length === 0) return [];
	let n = new Set(t.map((e) => e.projectKey)), r = /* @__PURE__ */ new Set(), i = [];
	for (let t of e) {
		let e = I0(t);
		if (!e || e.kind !== "repository" || e.localKey === e.key || !n.has(e.localKey)) continue;
		let a = `${e.localKey}\0${e.key}`;
		r.has(a) || (r.add(a), i.push({
			fromProjectKey: e.localKey,
			toProjectKey: e.key,
			toKind: "repository",
			label: e.label
		}));
	}
	return i;
}
function B0() {
	let e = /* @__PURE__ */ new Set();
	return {
		tryStart(t) {
			let n = `${t.fromProjectKey}\0${t.toProjectKey}`;
			return !e.has(n) && (e.add(n), !0);
		},
		finish(t) {
			e.delete(`${t.fromProjectKey}\0${t.toProjectKey}`);
		}
	};
}
function V0(e) {
	if (!e.isAuthenticated || !e.workspaces || e.workspaces.length === 0 || !L0(e.group)) return null;
	let t = R0(e.group, e.rows);
	return {
		id: "fide-workspaces",
		label: "Workspaces",
		separatorBefore: !0,
		children: e.workspaces.map((e) => ({
			id: `${P0}${e.publicId}`,
			label: e.name,
			checked: t.has(e.publicId)
		}))
	};
}
function H0(e) {
	if (!e || !e.startsWith(P0)) return null;
	let t = e.slice(23);
	return t.length > 0 ? t : null;
}
Vu(), hm(), xm(), w1();
var U0 = [], W0 = mm({
	status: "unavailable",
	rows: U0,
	retryLoad: () => {},
	toggleGroupWorkspace: async () => {}
}), G0 = W0.useValue;
function K0({ status: e, rows: t, retryLoad: n, addMutation: r, removeMutation: i, rekeyMutation: a }) {
	let { isAuthenticated: o } = gm(), s = Be(), c = g(B0());
	d(() => {
		if (e !== "ready" || !a || !o) return;
		let n = z0(s, t);
		if (n.length === 0) return;
		let r = c.current;
		for (let e of n) r.tryStart(e) && a({
			fromProjectKey: e.fromProjectKey,
			toProjectKey: e.toProjectKey,
			toKind: e.toKind,
			label: e.label
		}).catch(() => {}).finally(() => {
			r.finish(e);
		});
	}, [
		o,
		s,
		a,
		t,
		e
	]);
	let l = Re(async (e) => {
		if (!r) throw Error("Fide workspaces require VITE_CONVEX_URL to be configured.");
		await r(e);
	}), u = Re(async (e) => {
		if (!i) throw Error("Fide workspaces require VITE_CONVEX_URL to be configured.");
		await i(e);
	}), f = {
		status: e,
		rows: t,
		retryLoad: n,
		toggleGroupWorkspace: Re(async (e, n, r) => {
			let i = L0(e);
			if (!i) return;
			let a = R0(e, t).has(n);
			try {
				if (a) {
					let e = t.filter((e) => e.workspacePublicId === n && i.matchKeys.has(e.projectKey)).map((e) => e.projectKey);
					await Promise.all((e.length > 0 ? e : [i.key]).map((e) => u({
						workspacePublicId: n,
						projectKey: e
					})));
				} else await l({
					workspacePublicId: n,
					projectKey: i.key,
					kind: i.kind,
					label: i.label
				});
			} catch (e) {
				if (r?.notifyOnError) {
					U.add(Le({
						type: "error",
						title: "Failed to update workspace",
						description: S1(e, "Could not update workspace project membership.")
					}));
					return;
				}
				throw e;
			}
		})
	};
	return W0.usePublish(f), null;
}
function q0({ retryLoad: e }) {
	let { isAuthenticated: t } = gm(), n = fu(C1.workspaceProjects.listForUser, t ? {} : "skip"), r = pu(C1.workspaceProjects.add), i = pu(C1.workspaceProjects.remove), a = pu(C1.workspaceProjects.rekey);
	return /* @__PURE__ */ L(K0, {
		status: t ? n === void 0 ? "loading" : "ready" : "unavailable",
		rows: t && n ? n : U0,
		retryLoad: e,
		addMutation: r,
		removeMutation: i,
		rekeyMutation: a
	});
}
function J0() {
	let { convexConfigured: e, isAuthenticated: t, session: n } = gm(), [r, i] = _(0), a = Re(() => {
		i((e) => e + 1);
	});
	return !e || !t ? /* @__PURE__ */ L(K0, {
		status: "unavailable",
		rows: U0,
		retryLoad: a,
		addMutation: null,
		removeMutation: null,
		rekeyMutation: null
	}) : /* @__PURE__ */ L(_e, {
		resetKeys: [n.id, r],
		fallback: /* @__PURE__ */ L(K0, {
			status: "error",
			rows: U0,
			retryLoad: a,
			addMutation: null,
			removeMutation: null,
			rekeyMutation: null
		}),
		children: /* @__PURE__ */ L(q0, { retryLoad: a })
	});
}
// src/ToolsLoading.tsx
function Y0({ label: e, children: t }) {
	return /* @__PURE__ */ L("div", {
		role: "status",
		"aria-label": e,
		className: "flex min-h-0 flex-1 flex-col transition-opacity delay-150 duration-150 starting:opacity-0 motion-reduce:transition-none",
		children: t ?? /* @__PURE__ */ R("div", {
			"aria-hidden": !0,
			className: "space-y-4 p-3",
			children: [
				/* @__PURE__ */ L(Ze, { className: "h-3 w-2/3 max-w-72" }),
				/* @__PURE__ */ L(Ze, { className: "h-3 w-1/2 max-w-56" }),
				/* @__PURE__ */ L(Ze, { className: "h-3 w-3/5 max-w-64" })
			]
		})
	});
}
var X0 = G((() => {}));
// src/gateway/app/AppRead.tsx
function Z0({ load: e, children: t }) {
	let [n] = _(() => z.make(H.promise(e)));
	return /* @__PURE__ */ L(Q0, {
		atom: n,
		children: t
	});
}
function Q0({ atom: e, pending: t = /* @__PURE__ */ L(Y0, { label: "Loading app details" }), children: n }) {
	let r = se(e), i = oe(e);
	if (r._tag === "Failure") throw r.cause;
	return r._tag !== "Success" || r.waiting && !r.value.ok ? t : r.value.ok ? n(r.value.data) : /* @__PURE__ */ R("div", {
		role: "alert",
		className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3",
		children: [/* @__PURE__ */ L("p", {
			className: "text-sm text-destructive",
			children: Qh(r.value.error)
		}), /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			onClick: i,
			children: "Retry"
		})]
	});
}
function $0({ text: e }) {
	return /* @__PURE__ */ L("pre", {
		className: "max-h-[26rem] overflow-auto rounded-lg border bg-muted/20 p-3 font-mono text-xs leading-5 whitespace-pre-wrap wrap-anywhere",
		children: e
	});
}
function ev({ label: e, value: t }) {
	return /* @__PURE__ */ R("details", {
		className: "space-y-2",
		children: [/* @__PURE__ */ L("summary", {
			className: "cursor-pointer text-xs font-medium text-muted-foreground",
			children: e
		}), /* @__PURE__ */ L($0, { text: JSON.stringify(t, null, 2) })]
	});
}
function tv({ children: e }) {
	return /* @__PURE__ */ L("p", {
		className: "rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground",
		children: e
	});
}
var nv = G((() => {
	X0(), Ag();
}));
// src/gateway/GatewayAccountDialog.tsx
function rv(e, t) {
	if (!e) return null;
	let n = t?.[e];
	return n?.type === "oauth2" ? "OAuth" : n?.type === "secrets" ? n.label || "API key" : e;
}
function iv({ workspace: e, accountId: t, detail: n, onClose: r, onSaved: i, reconnect: a }) {
	let [o, s] = _(!1), c = (n) => /* @__PURE__ */ L(av, {
		detail: n,
		disconnect: async () => {
			s(!0);
			let n = await Z.disconnectAccount(e, t);
			return s(!1), n.ok ? (U.add({
				type: "success",
				title: "Account disconnected"
			}), r(), i(), null) : Qh(n.error);
		},
		workspace: e,
		refresh: i,
		reconnect: a,
		saving: o,
		save: async (n) => {
			s(!0);
			let a = await Z.updateAccount(e, t, n);
			return s(!1), a.ok ? (r(), i(), null) : Qh(a.error);
		}
	});
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			!e && !o && r();
		},
		children: /* @__PURE__ */ R(we, {
			className: "max-w-lg",
			showCloseButton: !o,
			children: [/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "Account details" }), /* @__PURE__ */ L(be, { children: "These details apply everywhere this account is linked." })] }), n ? c(n) : /* @__PURE__ */ L(Z0, {
				load: (n) => Z.getAccount(e, t, { signal: n }),
				children: c
			})]
		})
	});
}
function av({ disconnect: e, reconnect: t, workspace: n, refresh: r, detail: i, saving: a, save: o }) {
	let { account: s, canManage: c } = i, l = Ng(s.label), [u, d] = _(l), [f, p] = _(!1), [m, h] = _(null), g = Fg(i.health), v = i.health.info?.email, y = rv(s.method, i.provider.definition.auth), b = i.provider.definition.name, x = b === "Executor" && s.label === "Your Executor access" ? "Fide" : b, [S, C] = _(s.description ?? ""), [w, T] = _(null), E = u.trim(), D = S.trim() || null, O = {
		...E === l ? {} : { label: E },
		...D === s.description ? {} : { description: D }
	}, k = c && !a && E.length > 0 && Object.keys(O).length > 0;
	return /* @__PURE__ */ R("form", {
		className: "flex min-h-0 flex-col",
		onSubmit: async (e) => {
			if (e.preventDefault(), e.stopPropagation(), !k) return;
			T(null);
			let t = await o(O);
			t && T(t);
		},
		children: [
			/* @__PURE__ */ L(Ce, { children: /* @__PURE__ */ R("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ R("label", {
						className: "flex flex-col gap-2 text-sm font-medium",
						children: ["Account name", /* @__PURE__ */ L(B, {
							required: !0,
							maxLength: 120,
							value: u,
							readOnly: !c,
							disabled: a,
							onChange: (e) => d(e.target.value)
						})]
					}),
					/* @__PURE__ */ R("label", {
						className: "flex flex-col gap-2 text-sm font-medium",
						children: [
							"Description for agents",
							/* @__PURE__ */ L(Gn, {
								rows: 4,
								maxLength: 500,
								value: S,
								readOnly: !c,
								disabled: a,
								onChange: (e) => C(e.target.value),
								placeholder: c ? "For example, use this account for support tickets in the production workspace." : void 0
							}),
							/* @__PURE__ */ L("span", {
								className: "text-xs font-normal text-muted-foreground",
								children: "Optional. Agents use this description and the account name to choose between accounts. Leave out passwords and API keys."
							})
						]
					}),
					/* @__PURE__ */ R("section", {
						className: "space-y-2 text-sm",
						children: [
							/* @__PURE__ */ L("h3", {
								className: "font-medium",
								children: "Sign-in details"
							}),
							/* @__PURE__ */ L("p", {
								className: "break-words text-muted-foreground",
								children: [
									x,
									y === "Executor API key" ? "Fide API key" : y,
									g,
									v === g ? null : v
								].filter(Boolean).join(" · ")
							}),
							c && /* @__PURE__ */ R("div", {
								className: "flex flex-wrap gap-2",
								children: [t && /* @__PURE__ */ L(P, {
									type: "button",
									variant: "outline",
									size: "sm",
									disabled: a || Object.keys(O).length > 0,
									onClick: t,
									children: "Reconnect"
								}), /* @__PURE__ */ L(P, {
									type: "button",
									variant: "destructive-outline",
									size: "sm",
									disabled: a,
									onClick: () => p(!0),
									children: "Disconnect"
								})]
							})
						]
					}),
					/* @__PURE__ */ L(ov, {
						workspace: n,
						detail: i,
						refresh: r
					}),
					!c && /* @__PURE__ */ L("p", {
						className: "text-sm text-muted-foreground",
						children: "You can view this account but don’t have permission to edit it."
					}),
					w && /* @__PURE__ */ L("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: w
					})
				]
			}) }),
			/* @__PURE__ */ R(xe, { children: [/* @__PURE__ */ L(ye, {
				render: /* @__PURE__ */ L(P, {
					type: "button",
					variant: "outline",
					disabled: a
				}),
				children: c ? "Cancel" : "Close"
			}), c && /* @__PURE__ */ L(P, {
				type: "submit",
				disabled: !k,
				children: a && !f ? "Saving…" : "Save changes"
			})] }),
			/* @__PURE__ */ L(Rn, {
				open: f,
				onOpenChange: (e) => {
					!e && !a && (p(!1), h(null));
				},
				children: /* @__PURE__ */ R(Un, { children: [
					/* @__PURE__ */ R(Hn, { children: [/* @__PURE__ */ R(Wn, { children: [
						"Disconnect ",
						l || x,
						"?"
					] }), /* @__PURE__ */ R(Bn, { children: [
						"This removes the saved ",
						x,
						" credentials from this workspace. Apps or workspace servers using this account will stop working until another account is linked."
					] })] }),
					m ? /* @__PURE__ */ L("p", {
						role: "alert",
						className: "px-6 text-xs text-destructive",
						children: m
					}) : null,
					/* @__PURE__ */ R(Vn, { children: [/* @__PURE__ */ L(zn, {
						render: /* @__PURE__ */ L(P, {
							variant: "outline",
							disabled: a
						}),
						children: "Cancel"
					}), /* @__PURE__ */ L(P, {
						variant: "destructive",
						disabled: a,
						type: "button",
						onClick: async () => {
							h(null), h(await e());
						},
						children: a ? "Disconnecting…" : "Disconnect"
					})] })
				] })
			})
		]
	});
}
function ov({ workspace: e, detail: t, refresh: n }) {
	let [r, i] = _(t.health), [a, o] = _(!1), [s, c] = _();
	return /* @__PURE__ */ R("section", {
		className: "space-y-2 text-sm",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ L("h3", {
					className: "font-medium",
					children: "Account health"
				}), /* @__PURE__ */ L(P, {
					type: "button",
					size: "sm",
					variant: "outline",
					disabled: a,
					onClick: async () => {
						o(!0), c(void 0);
						let r = await Z.checkAccount(e, t.account.id);
						if (o(!1), !r.ok) return c(Qh(r.error));
						i(r.data), n();
					},
					children: a ? "Checking…" : "Check health"
				})]
			}),
			s && /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-destructive",
				children: s
			}),
			r.apps.length === 0 && /* @__PURE__ */ L("p", {
				className: "text-muted-foreground",
				children: "No app checks available."
			}),
			r.apps.map(({ app: e, checkable: n, check: r }) => /* @__PURE__ */ R("div", {
				className: "border-t pt-2",
				children: [/* @__PURE__ */ R("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ L("span", { children: t.apps.find((t) => t.id === e)?.name ?? e }), /* @__PURE__ */ R("span", { children: [n ? r ? r.status.replaceAll("_", " ") : "Not checked" : "No check available", r && !r.current ? " · outdated" : ""] })]
				}), r && /* @__PURE__ */ R("p", {
					className: "text-xs text-muted-foreground",
					children: [
						new Date(r.checkedAt).toLocaleString(),
						" ",
						r.message
					]
				})]
			}, e))
		]
	});
}
var sv = G((() => {
	qg(), nv(), Ag(), B_();
}));
// src/gateway/GatewayTable.tsx
function cv({ kind: e, lastLabel: t, children: n }) {
	let r = t ? [...fv[e].slice(0, -1), t] : fv[e];
	return /* @__PURE__ */ L("div", {
		className: "@container/gateway",
		children: /* @__PURE__ */ R("div", {
			className: ke("divide-y divide-border/50 @min-[42rem]/gateway:grid", uv[e]),
			children: [/* @__PURE__ */ L("div", {
				"aria-hidden": !0,
				className: "@max-[42rem]/gateway:hidden grid-cols-subgrid items-center gap-x-4 px-4 py-2 text-xs font-normal text-muted-foreground/75 @min-[42rem]/gateway:col-span-full @min-[42rem]/gateway:grid",
				children: r.map((e) => /* @__PURE__ */ L("span", {
					className: "truncate",
					children: e
				}, e))
			}), n]
		})
	});
}
function lv({ title: e, description: t, status: n, control: r, open: i }) {
	return /* @__PURE__ */ R("div", {
		className: ke(pv, i && "relative hover:bg-muted/50"),
		children: [
			i && /* @__PURE__ */ L("button", {
				type: "button",
				className: "absolute inset-0 cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
				"aria-label": i.label,
				onClick: i.onClick
			}),
			/* @__PURE__ */ L("div", {
				className: "min-w-0 text-sm font-medium [overflow-wrap:anywhere]",
				children: e
			}),
			/* @__PURE__ */ L("div", {
				className: "min-w-0 text-xs text-muted-foreground [overflow-wrap:anywhere] @max-[42rem]/gateway:row-start-2",
				children: t
			}),
			n && /* @__PURE__ */ L("div", {
				className: "@max-[42rem]/gateway:row-start-3",
				children: n
			}),
			/* @__PURE__ */ L("div", {
				className: "flex justify-end @max-[42rem]/gateway:col-start-2 @max-[42rem]/gateway:row-start-1 @max-[42rem]/gateway:row-span-2",
				children: i ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
					className: "relative",
					children: r
				}), /* @__PURE__ */ L(qi, {
					"aria-hidden": !0,
					className: "ms-1 size-4 self-center text-muted-foreground pointer-events-none"
				})] }) : r
			})
		]
	});
}
var uv, dv, fv, pv, mv = G((() => {
	J(), uv = {
		apps: "@min-[42rem]/gateway:grid-cols-[17rem_minmax(0,1fr)_5rem_max-content]",
		accounts: "@min-[42rem]/gateway:grid-cols-[minmax(0,1fr)_minmax(10rem,1fr)_8rem_max-content]",
		clients: "@min-[42rem]/gateway:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto]",
		connections: "@min-[42rem]/gateway:grid-cols-[minmax(13rem,1fr)_minmax(10rem,1fr)_12rem_max-content]"
	}, dv = "Status", fv = {
		apps: [
			"App",
			"Description",
			"Accounts"
		],
		accounts: [
			"Account",
			"Used by",
			dv
		],
		clients: ["Application", "Activity"],
		connections: [
			"Server",
			"Apps",
			"Projects"
		]
	}, pv = "grid min-h-11 @max-[42rem]/gateway:grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-3 py-2.5 sm:px-4 @min-[42rem]/gateway:col-span-full @min-[42rem]/gateway:grid-cols-subgrid";
}));
// src/gateway/GatewayAppIcon.tsx
function hv({ source: e, size: t = "md", className: n }) {
	let { resolvedTheme: r } = Qe(), [i, a] = _(null), o = e.kind === "image" ? e[r] : null;
	return /* @__PURE__ */ L("span", {
		"aria-hidden": !0,
		className: ke("inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-background", t === "sm" ? "size-5 rounded-md" : "size-8 rounded-lg", n),
		children: e.kind === "fide" ? /* @__PURE__ */ L(d0, { className: t === "sm" ? "size-3" : "size-4.5" }) : o && o !== i ? /* @__PURE__ */ L("img", {
			src: o,
			alt: "",
			loading: "lazy",
			referrerPolicy: "no-referrer",
			className: "size-[70%] object-contain",
			onError: () => a(o)
		}, o) : /* @__PURE__ */ L(qa, { className: ke("text-muted-foreground", t === "sm" ? "size-3" : "size-4") })
	});
}
function gv({ summary: e, label: t, apps: n, catalogIcons: r }) {
	if (!n.length) return /* @__PURE__ */ L("span", {
		className: "text-xs text-muted-foreground",
		children: e
	});
	let i = n.slice(0, 4);
	return /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ R(tt, {
		render: /* @__PURE__ */ L("span", { className: "flex min-w-0 items-center gap-2" }),
		children: [
			/* @__PURE__ */ R("span", {
				className: "flex shrink-0 items-center -space-x-1",
				children: [i.map((e) => /* @__PURE__ */ L(hv, {
					size: "sm",
					source: Lm(e, r),
					className: "ring-2 ring-card"
				}, e.id)), n.length > i.length ? /* @__PURE__ */ R("span", {
					className: "inline-flex min-w-5 h-5 px-1 items-center justify-center rounded-md border border-border bg-muted text-3xs text-muted-foreground ring-2 ring-card",
					children: ["+", n.length - i.length]
				}) : null]
			}),
			/* @__PURE__ */ R("span", {
				className: "sr-only",
				children: [t, " "]
			}),
			n.length === 1 ? /* @__PURE__ */ L("span", {
				className: "truncate text-sm",
				children: n[0]?.name
			}) : /* @__PURE__ */ L("span", {
				className: "sr-only",
				children: e
			})
		]
	}), /* @__PURE__ */ L(et, {
		className: "max-w-xs",
		children: e
	})] });
}
var _v = G((() => {
	Vm(), S0(), J();
}));
// src/gateway/GatewayErrorState.tsx
function vv({ title: e, titleAction: t, error: n, onRetry: r, unauthenticatedNoun: i = "workspace tools" }) {
	if (n.kind === "unauthenticated") return /* @__PURE__ */ L(I, { children: /* @__PURE__ */ L(Ge, {
		title: e,
		titleAction: t,
		children: /* @__PURE__ */ L(We, {
			title: "Session expired",
			description: `Your Fide session expired. Sign in again to manage ${i}.`,
			control: /* @__PURE__ */ L("div", {
				className: "flex items-center gap-2",
				children: /* @__PURE__ */ R(P, {
					size: "sm",
					variant: "outline",
					onClick: r,
					children: [/* @__PURE__ */ L(co, {
						className: "size-3.5",
						"aria-hidden": !0
					}), "Retry"]
				})
			})
		})
	}) });
	if (n.kind === "unavailable") return /* @__PURE__ */ L(Ge, {
		title: e,
		titleAction: t,
		children: /* @__PURE__ */ L(We, {
			title: "Workspace tools unavailable",
			description: n.message,
			control: /* @__PURE__ */ R(P, {
				size: "sm",
				variant: "outline",
				onClick: r,
				children: [/* @__PURE__ */ L(co, {
					className: "size-3.5",
					"aria-hidden": !0
				}), "Retry"]
			})
		})
	});
	let a = n.kind === "drift" ? "Gateway response mismatch" : n.kind === "forbidden" ? "Permission denied" : "Could not load workspace tools";
	return /* @__PURE__ */ L(Ge, {
		title: e,
		titleAction: t,
		children: /* @__PURE__ */ L(We, {
			title: a,
			description: n.message,
			control: /* @__PURE__ */ R(P, {
				size: "sm",
				variant: "outline",
				onClick: r,
				children: [/* @__PURE__ */ L(co, {
					className: "size-3.5",
					"aria-hidden": !0
				}), "Retry"]
			})
		})
	});
}
var yv = G((() => {
	J();
}));
// src/gateway/GatewayAccountsTab.tsx
function bv(e) {
	switch (e.tone) {
		case "success": return "success";
		case "warning": return "warning";
		case "neutral": return "outline";
	}
}
function xv(e) {
	return e.kind === "api_error" && e.description ? e.title ? `${e.title}: ${e.description}` : e.description : e.message;
}
function Sv({ workspace: e, connection: t, method: n, submitting: r, start: i }) {
	let a = t.provider.id, o = t.reconnectAccount !== null, [s, c] = _(), [l, u] = _();
	if (d(() => {
		let t = new AbortController();
		return Z.getOAuthSetup(e, a, n, t.signal).then((e) => {
			t.signal.aborted || c(e.ok ? Wg(e.data, o) : xv(e.error));
		}), () => t.abort();
	}, [
		e,
		a,
		n,
		o
	]), s === void 0) return /* @__PURE__ */ L("p", { children: "Checking OAuth clients…" });
	if (typeof s == "string") return /* @__PURE__ */ L("p", {
		role: "alert",
		children: s
	});
	if (!s.choices.length) return /* @__PURE__ */ L("p", {
		role: "alert",
		children: "This method requires client credentials. Set up the account in the Gateway dashboard."
	});
	let f = l === void 0 ? s.initial : s.choices.find((e) => e.key === l);
	return /* @__PURE__ */ R(I, { children: [s.choices.length > 1 && /* @__PURE__ */ R("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ L(Oe, {
			htmlFor: "gateway-oauth-client",
			children: "OAuth client"
		}), /* @__PURE__ */ R(ln, {
			value: f?.key ?? "",
			disabled: r,
			onValueChange: (e) => {
				typeof e == "string" && u(e);
			},
			children: [/* @__PURE__ */ L(mn, {
				id: "gateway-oauth-client",
				size: "sm",
				children: /* @__PURE__ */ L(hn, { children: f?.label ?? "Choose an OAuth client" })
			}), /* @__PURE__ */ L(pn, { children: s.choices.map((e) => /* @__PURE__ */ L(fn, {
				value: e.key,
				children: e.label
			}, e.key)) })]
		})]
	}), /* @__PURE__ */ R(P, {
		size: "sm",
		disabled: r || !f,
		onClick: () => {
			f && i(f);
		},
		children: [r ? "Starting sign-in…" : `Continue with ${t.provider.definition.name}`, /* @__PURE__ */ L(ma, {
			className: "size-3.5",
			"aria-hidden": !0
		})]
	})] });
}
function Cv({ replace: e, onOpenChange: t, workspacePublicId: n, targets: r, blockedTargets: i, onConnected: a, onOpenAppsTab: o }) {
	let [s] = _(() => r.length === 1 && i.length === 0 ? r[0] : void 0), [c, l] = _(null), [u, f] = _(null), [p, m] = _(""), [h, v] = _(""), [y, b] = _({}), [x, S] = _(null), [C, w] = _(!1), [T, E] = _(null), [D, O] = _(null), A = g(n);
	d(() => (A.current = n, () => {
		A.current = null;
	}), [n]);
	let j = () => {
		l(null), f(null), m(""), v(""), b({}), S(null), w(!1), E(null), O(null);
	}, M = (e) => {
		e || j(), t(e);
	}, N = async (t) => {
		if (x !== null) return;
		S(t.key), O(null), E(null);
		let r = await Z.startAppAccountConnection(n, t.appId, t.scope, t.requirement, e ? { account: e.id } : {});
		if (!r.ok) {
			S(null), O(xv(r.error));
			return;
		}
		let i = await Z.getAccountConnection(n, r.data.id);
		if (S(null), !i.ok) {
			O(xv(i.error));
			return;
		}
		let a = Object.keys(i.data.provider.definition.auth);
		l(t), f(i.data), m(e?.method ?? a[0] ?? ""), v(""), b({});
	}, ee = g(!1), te = Re(() => {
		s && !ee.current && (ee.current = !0, N(s));
	});
	d(() => {
		te();
	}, [te]);
	let ne = u ? Object.entries(u.provider.definition.auth).filter(([t]) => !e || t === e.method) : [], re = ne.find(([e]) => e === p) ?? ne[0] ?? null, F = re?.[0] ?? "", I = re?.[1] ?? null, ie = I ? Vg(I) : null, ae = ie !== null && Ug(ie, y) && !C, oe = async (e) => {
		if (e.preventDefault(), !u || !ie || !F || C) return;
		w(!0), O(null);
		let r = Hg(ie, y), i = h.trim(), o = await Z.submitAccountConnection(n, u.id, {
			method: F,
			...i ? { label: i } : {},
			fields: r
		});
		b({}), w(!1), o.ok ? (U.add({
			type: "success",
			title: `Connected ${u.provider.definition.name}`
		}), j(), t(!1), a()) : O(xv(o.error));
	}, se = async (e) => {
		let t = URL.canParse(e) ? new URL(e) : null;
		if (t?.protocol !== "https:" || t.username || t.password) O("Could not open the provider sign-in page.");
		else try {
			await k().shell.openExternal(t.href), E(e);
		} catch {
			O("Could not open the provider sign-in page.");
		}
	};
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: M,
		children: /* @__PURE__ */ R(we, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: e ? `Reconnect ${Ng(e.label)}` : u ? `Connect ${u.provider.definition.name}` : s ? `Connect ${s.providerName}` : "Connect account" }), /* @__PURE__ */ L(be, { children: e ? "Replace this account’s credentials everywhere it is linked. Existing links will stay in place." : u && c ? c.scope === "app" ? `Shared account for ${c.appName} (${c.requirement}). Anyone who can use the app uses this account through it.` : `Personal account for ${c.appName}. Used only when you or your agents run the app.` : s ? "Connect with an API key or by signing in." : "Choose which account to connect." })] }),
				/* @__PURE__ */ R(Ce, { children: [D ? /* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: D
				}) : null, u ? /* @__PURE__ */ R("div", {
					className: "space-y-4",
					children: [
						ne.length > 1 ? /* @__PURE__ */ R("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ L(Oe, {
								htmlFor: "gateway-auth-method",
								children: "Authentication method"
							}), /* @__PURE__ */ R(ln, {
								value: F,
								onValueChange: (e) => {
									typeof e == "string" && (m(e), b({}), E(null), O(null));
								},
								children: [/* @__PURE__ */ L(mn, {
									id: "gateway-auth-method",
									size: "sm",
									children: /* @__PURE__ */ L(hn, { children: I?.type === "secrets" ? I.label || F : I?.label || `OAuth (${F})` })
								}), /* @__PURE__ */ L(pn, { children: ne.map(([e, t]) => /* @__PURE__ */ L(fn, {
									value: e,
									children: t.type === "secrets" ? t.label || e : t.label || `OAuth (${e})`
								}, e)) })]
							})]
						}) : null,
						!e && /* @__PURE__ */ R("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ L(Oe, {
								htmlFor: "gateway-account-label",
								children: "Account name (optional)"
							}), /* @__PURE__ */ L(B, {
								id: "gateway-account-label",
								size: "sm",
								placeholder: `${u.provider.definition.name} account`,
								value: h,
								onChange: (e) => v(e.target.value)
							})]
						}),
						!I && /* @__PURE__ */ L("p", {
							role: "alert",
							children: "This sign-in method is no longer available."
						}),
						I?.type === "secrets" ? /* @__PURE__ */ R("form", {
							id: "gateway-secret-account-form",
							className: "space-y-3",
							onSubmit: (e) => void oe(e),
							children: [
								I.guide ? /* @__PURE__ */ L("p", {
									className: "text-xs text-muted-foreground",
									children: I.guide
								}) : null,
								ie && ie.fields.length > 0 ? ie.fields.map((e) => /* @__PURE__ */ R("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ R(Oe, {
											htmlFor: `gateway-field-${e.name}`,
											children: [e.label, e.required ? " *" : ""]
										}),
										e.options ? /* @__PURE__ */ R(ln, {
											value: y[e.name] ?? "",
											onValueChange: (t) => {
												typeof t == "string" && b((n) => ({
													...n,
													[e.name]: t
												}));
											},
											children: [/* @__PURE__ */ L(mn, {
												id: `gateway-field-${e.name}`,
												size: "sm",
												children: /* @__PURE__ */ L(hn, { placeholder: `Select ${e.label.toLowerCase()}` })
											}), /* @__PURE__ */ L(pn, { children: e.options.map((e) => /* @__PURE__ */ L(fn, {
												value: e,
												children: e
											}, e)) })]
										}) : /* @__PURE__ */ L(B, {
											id: `gateway-field-${e.name}`,
											size: "sm",
											type: e.secret ? "password" : e.type === "number" || e.type === "integer" ? "number" : "text",
											autoComplete: "off",
											required: e.required,
											value: y[e.name] ?? "",
											onChange: (t) => b((n) => ({
												...n,
												[e.name]: t.target.value
											}))
										}),
										e.description ? /* @__PURE__ */ L("p", {
											className: "text-xs text-muted-foreground",
											children: e.description
										}) : null
									]
								}, e.name)) : /* @__PURE__ */ L("p", {
									className: "text-xs text-muted-foreground",
									children: "This authentication method does not declare any editable credential fields."
								}),
								/* @__PURE__ */ L("p", {
									className: "text-xs text-muted-foreground",
									children: "Credentials are stored securely in the workspace gateway and are never shown again after saving."
								})
							]
						}) : I?.type === "oauth2" ? /* @__PURE__ */ R("div", {
							className: "space-y-3",
							children: [I.clientGuide ? /* @__PURE__ */ L("p", {
								className: "text-xs text-muted-foreground",
								children: I.clientGuide
							}) : null, T ? /* @__PURE__ */ R("div", {
								className: "space-y-2 rounded-lg border border-border p-3",
								children: [/* @__PURE__ */ L("p", {
									className: "text-xs text-muted-foreground",
									children: "Finish signing in with the same Fide account in your browser, then refresh accounts here."
								}), /* @__PURE__ */ R("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ L(P, {
										size: "sm",
										onClick: () => {
											j(), t(!1), a();
										},
										children: "Done, refresh accounts"
									}), /* @__PURE__ */ R(P, {
										size: "sm",
										variant: "outline",
										onClick: () => void se(T),
										children: ["Reopen sign-in", /* @__PURE__ */ L(ma, {
											className: "size-3.5",
											"aria-hidden": !0
										})]
									})]
								})]
							}) : /* @__PURE__ */ L(Sv, {
								workspace: n,
								connection: u,
								method: F,
								submitting: C,
								start: async (e) => {
									if (!u || !F || C) return;
									let r = n;
									w(!0), O(null);
									let i = h.trim(), o = await Z.startAccountConnectionOAuth(r, u.id, {
										method: F,
										...e.selection ? { client: e.selection } : {},
										...i ? { label: i } : {}
									});
									if (w(!1), A.current !== r) return;
									if (!o.ok) {
										O(xv(o.error));
										return;
									}
									if (o.data.status === "completed") {
										U.add({
											type: "success",
											title: `Connected ${u.provider.definition.name}`
										}), j(), t(!1), a();
										return;
									}
									let s = o.data.authorizationUrl;
									await se(s);
								}
							}, JSON.stringify([
								n,
								u.id,
								F
							]))]
						}) : /* @__PURE__ */ L("p", {
							className: "text-xs text-muted-foreground",
							children: "No supported authentication methods are available for this provider."
						})
					]
				}) : s && !D ? /* @__PURE__ */ L(Y0, { label: `Connecting ${s.providerName}` }) : r.length === 0 && i.length === 0 ? /* @__PURE__ */ L("p", {
					className: "text-sm text-muted-foreground",
					children: "No installed workspace apps with account requirements are available to connect yet. Install an app from the Apps tab first."
				}) : /* @__PURE__ */ R("div", {
					className: "space-y-2",
					children: [r.map((t) => {
						let n = x === t.key;
						return /* @__PURE__ */ R("div", {
							className: "flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5",
							children: [/* @__PURE__ */ R("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ R("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ L("span", {
										className: "truncate text-sm font-medium text-foreground",
										children: t.providerName
									}), /* @__PURE__ */ L(Ke, {
										variant: "outline",
										size: "sm",
										children: t.scope === "app" ? "Shared" : "Personal"
									})]
								}), /* @__PURE__ */ R("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [
										"For ",
										t.appName,
										!Kg(t.requirement, t.providerName) && ` · ${t.requirement}`
									]
								})]
							}), /* @__PURE__ */ L(P, {
								size: "sm",
								variant: "outline",
								disabled: x !== null,
								onClick: () => void N(t),
								children: n ? "Starting…" : e ? "Reconnect" : "Connect"
							})]
						}, t.key);
					}), i.map((e) => /* @__PURE__ */ R("div", {
						className: "flex items-start justify-between gap-3 rounded-lg border border-border/70 bg-muted/30 px-3 py-2.5",
						children: [/* @__PURE__ */ R("div", {
							className: "min-w-0 space-y-1",
							children: [
								/* @__PURE__ */ R("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ L("span", {
										className: "truncate text-sm font-medium text-muted-foreground",
										children: e.providerName
									}), /* @__PURE__ */ L(Ke, {
										variant: "outline",
										size: "sm",
										children: "Personal"
									})]
								}),
								/* @__PURE__ */ R("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [
										"For ",
										e.appName,
										!Kg(e.requirement, e.providerName) && ` · ${e.requirement}`
									]
								}),
								/* @__PURE__ */ L("p", {
									className: "text-xs text-muted-foreground",
									children: "You can manage this app, but need access to connect your own account. Share it with Everyone or a group you're in."
								})
							]
						}), o ? /* @__PURE__ */ L(P, {
							size: "sm",
							variant: "outline",
							className: "shrink-0",
							onClick: () => {
								j(), t(!1), o();
							},
							children: "Manage access"
						}) : null]
					}, e.key))]
				})] }),
				/* @__PURE__ */ R(xe, { children: [
					u && !s ? /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "ghost-muted",
						disabled: C,
						onClick: () => {
							f(null), l(null), b({}), E(null), O(null);
						},
						children: "Back"
					}) : null,
					/* @__PURE__ */ L(ye, {
						render: /* @__PURE__ */ L(P, {
							size: "sm",
							variant: "outline",
							disabled: C
						}),
						children: "Cancel"
					}),
					u && I?.type === "secrets" ? /* @__PURE__ */ R(P, {
						size: "sm",
						type: "submit",
						form: "gateway-secret-account-form",
						disabled: !ae,
						children: [/* @__PURE__ */ L(Ea, {
							className: "size-3.5",
							"aria-hidden": !0
						}), C ? "Connecting…" : "Save account"]
					}) : null
				] })
			]
		})
	});
}
function wv({ workspace: e, onOpenAppsTab: t }) {
	let n = X_(e.publicId, J_().gatewayAccountsAtom(e.publicId)), [r, i] = _(null), [a, o] = _(null), [s, c] = _(!1), l = n.refresh;
	if (n.loading) return /* @__PURE__ */ L(Ge, {
		title: "Accounts",
		children: /* @__PURE__ */ L(Y0, { label: "Loading workspace accounts" })
	});
	if (n.error !== null) return /* @__PURE__ */ L(vv, {
		title: "Accounts",
		error: n.error,
		onRetry: l,
		unauthenticatedNoun: "workspace accounts"
	});
	if (n.data === null) return null;
	let { resources: u, catalog: d, detailsById: f } = n.data, p = jg(u), m = Im(d), h = ({ accountId: e, label: t, providerName: n, health: r, linkedApps: i }) => {
		let a = Pg(t, n), s = Mg(f.get(e)?.health ?? r), c = i.map((e) => e.name).join(", ") || "No linked apps";
		return /* @__PURE__ */ R("button", {
			type: "button",
			className: `${pv} w-full cursor-pointer text-left hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
			onClick: () => o(e),
			children: [
				/* @__PURE__ */ L("span", {
					className: "min-w-0 truncate text-sm font-medium",
					children: a
				}),
				/* @__PURE__ */ L("span", {
					className: "flex min-w-0 items-center @max-[42rem]/gateway:row-start-2",
					children: /* @__PURE__ */ L(gv, {
						apps: i,
						catalogIcons: m,
						summary: c,
						label: "Used by"
					})
				}),
				/* @__PURE__ */ L("span", {
					className: "@max-[42rem]/gateway:row-start-3",
					children: /* @__PURE__ */ L(Ke, {
						variant: bv(s),
						size: "sm",
						children: s.label
					})
				}),
				/* @__PURE__ */ L(qi, {
					"aria-hidden": !0,
					className: "size-4 justify-self-end text-muted-foreground @max-[42rem]/gateway:col-start-2 @max-[42rem]/gateway:row-start-1 @max-[42rem]/gateway:row-span-3"
				})
			]
		}, e);
	}, g = Ig(u.apps), v = a ? f.get(a)?.account : r, y = v ? g.filter((e) => e.providerId === v.provider && u.apps.some((t) => t.app.id === e.appId && (e.scope === "app" ? t.appLinks.some((t) => t.account === v.id && t.requirement === e.requirement) : t.linkedAccounts.includes(v.id)))) : [], b = Lg(u.apps), x = g.length > 0 || b.length > 0, S = p.personal.length === 0 && p.appLinked.length === 0;
	return /* @__PURE__ */ R("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center justify-end gap-2 px-3 sm:px-4",
				children: [/* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
					render: /* @__PURE__ */ L(P, {
						size: "icon-sm",
						variant: "outline",
						"aria-label": n.refreshing ? "Refreshing accounts" : "Refresh accounts",
						disabled: n.refreshing,
						onClick: l
					}),
					children: /* @__PURE__ */ L(Kn, { refreshing: n.refreshing })
				}), /* @__PURE__ */ L(et, {
					side: "top",
					children: "Refresh accounts"
				})] }), /* @__PURE__ */ R(P, {
					size: "sm",
					variant: "outline",
					disabled: !x,
					onClick: () => c(!0),
					children: [/* @__PURE__ */ L(no, {
						className: "size-3.5",
						"aria-hidden": !0
					}), "Connect account"]
				})]
			}),
			S ? /* @__PURE__ */ L(Ge, {
				title: "Accounts",
				children: /* @__PURE__ */ L(We, {
					title: "No accounts connected yet.",
					description: g.length > 0 ? "Choose an installed app requirement to add a personal or shared account." : b.length > 0 ? "Some installed apps need access before you can connect your own personal account." : d.length > 0 ? `Install an app from the Apps tab (${d.length} catalog apps available) to connect an account.` : "Install an app from the Apps tab to connect an account.",
					control: x ? /* @__PURE__ */ R(P, {
						size: "sm",
						onClick: () => c(!0),
						children: [/* @__PURE__ */ L(no, {
							className: "size-3.5",
							"aria-hidden": !0
						}), "Connect account"]
					}) : null
				})
			}) : /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(Ge, {
				title: "Personal accounts",
				description: `Used only when you or your agents run an app. Sharing an app doesn’t share these.${u.apps.some(({ access: e }) => e.canManage && !e.canUse) ? " An account you shared through an app you manage but can’t use may also appear here." : ""}`,
				children: p.personal.length === 0 ? /* @__PURE__ */ L(We, {
					title: "No personal accounts",
					description: "Connect an account to use with your apps."
				}) : /* @__PURE__ */ L(cv, {
					kind: "accounts",
					children: p.personal.map(h)
				})
			}), p.appLinked.length > 0 && /* @__PURE__ */ L(Ge, {
				title: "Shared app accounts",
				description: "Anyone who can use the app uses these accounts through it. Only the person who connected an account can change it.",
				children: /* @__PURE__ */ L(cv, {
					kind: "accounts",
					children: p.appLinked.map(h)
				})
			})] }),
			a && /* @__PURE__ */ L(iv, {
				workspace: e.publicId,
				accountId: a,
				detail: f.get(a),
				reconnect: v && y.length ? () => {
					o(null), i(v);
				} : void 0,
				onClose: () => o(null),
				onSaved: l
			}),
			r && /* @__PURE__ */ L(Cv, {
				replace: r,
				targets: y,
				blockedTargets: [],
				workspacePublicId: e.publicId,
				onConnected: l,
				onOpenChange: (e) => {
					e || i(null);
				}
			}),
			s ? /* @__PURE__ */ L(Cv, {
				onOpenChange: c,
				workspacePublicId: e.publicId,
				targets: g,
				blockedTargets: b,
				onConnected: l,
				onOpenAppsTab: t
			}) : null
		]
	});
}
var Tv = G((() => {
	sv(), X0(), mv(), r1(), J(), qg(), _v(), Vm(), B_(), yv();
}));
// src/gateway/AddAppMenu.tsx
function Ev({ onScratch: e, onMcpServer: t, onCatalog: n }) {
	return /* @__PURE__ */ R(b, { children: [/* @__PURE__ */ R(O, {
		render: /* @__PURE__ */ L(P, { size: "sm" }),
		children: ["Add app", /* @__PURE__ */ L(Vi, {
			className: "size-3.5",
			"aria-hidden": !0
		})]
	}), /* @__PURE__ */ R(w, {
		align: "end",
		className: "w-80 max-w-[calc(100vw-2rem)]",
		children: [
			/* @__PURE__ */ R(x, { children: [
				/* @__PURE__ */ L(S, { children: "Create your own" }),
				/* @__PURE__ */ L(Dv, {
					icon: /* @__PURE__ */ L($a, {
						"aria-hidden": !0,
						className: "size-4"
					}),
					title: "From scratch",
					description: "Describe it and your agent builds it",
					onClick: e
				}),
				/* @__PURE__ */ L(Dv, {
					icon: /* @__PURE__ */ L(Ov, {}),
					title: "From an MCP server",
					description: "Turn a remote MCP server into an app",
					onClick: t
				})
			] }),
			/* @__PURE__ */ L(T, {}),
			/* @__PURE__ */ L(Dv, {
				icon: /* @__PURE__ */ L(Io, {
					"aria-hidden": !0,
					className: "size-4"
				}),
				title: "Browse app catalog",
				description: "Gmail, Notion, Linear and more, ready to add",
				onClick: n
			})
		]
	})] });
}
function Dv({ icon: e, title: t, description: n, onClick: r }) {
	return /* @__PURE__ */ L(C, {
		onClick: r,
		children: /* @__PURE__ */ R("span", {
			className: "flex min-w-0 items-start gap-3 py-1.5",
			children: [/* @__PURE__ */ L("span", {
				className: "mt-0.5 shrink-0 text-muted-foreground",
				children: e
			}), /* @__PURE__ */ R("span", {
				className: "flex min-w-0 flex-col gap-0.5",
				children: [/* @__PURE__ */ L("span", {
					className: "font-medium",
					children: t
				}), /* @__PURE__ */ L("span", {
					className: "text-xs text-muted-foreground",
					children: n
				})]
			})]
		})
	});
}
function Ov() {
	return /* @__PURE__ */ R("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 195 195",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "14",
		strokeLinecap: "round",
		className: "size-4",
		children: [
			/* @__PURE__ */ L("path", { d: "M25 97.85 92.88 29.97a24 24 0 0 1 33.94 33.94l-51.26 51.27" }),
			/* @__PURE__ */ L("path", { d: "m76.27 114.47 50.55-50.56a24 24 0 0 1 33.95 0l.35.36a24 24 0 0 1 0 33.94L99.72 159.6a8 8 0 0 0 0 11.31l12.61 12.61" }),
			/* @__PURE__ */ L("path", { d: "M109.85 46.94 59.65 97.15a24 24 0 0 0 33.94 33.94l50.2-50.21" })
		]
	});
}
var kv = G((() => {
	J();
}));
// src/ToolsFilters.tsx
function Av() {
	let [e, t] = _({});
	return {
		filters: e,
		setFilters: t
	};
}
function jv({ children: e }) {
	let t = Av();
	return /* @__PURE__ */ L(Nv, {
		value: t,
		children: e
	});
}
function Mv(e, t) {
	let n = l(Nv);
	if (!n) throw Error("Tools filters require the Tools settings page.");
	return [n.filters[e] ?? t, (t) => n.setFilters((n) => ({
		...n,
		[e]: t
	}))];
}
var Nv, Pv = G((() => {
	Nv = r(null);
}));
// src/gateway/CatalogGrid.tsx
function Fv({ items: e, empty: t, children: n }) {
	let [r, i] = _(Lv);
	return e.length ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
		className: "grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3",
		children: e.slice(0, r).map(n)
	}), e.length > r && /* @__PURE__ */ L("div", {
		className: "mt-4 flex justify-center",
		children: /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			onClick: () => i(r + Lv),
			children: "Show more"
		})
	})] }) : /* @__PURE__ */ L(tv, { children: t });
}
function Iv({ icon: e, name: t, detail: n, description: r, onSelect: i }) {
	return /* @__PURE__ */ R("button", {
		type: "button",
		className: "flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border p-4 text-start outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
		onClick: i,
		children: [e, /* @__PURE__ */ R("span", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ L("span", {
					className: "block truncate font-medium",
					children: t
				}),
				n && /* @__PURE__ */ L("span", {
					className: "block truncate text-xs text-muted-foreground",
					children: n
				}),
				/* @__PURE__ */ L("span", {
					className: "mt-1.5 line-clamp-2 text-xs text-muted-foreground wrap-anywhere",
					children: r
				})
			]
		})]
	});
}
var Lv, Rv = G((() => {
	nv(), Lv = 30;
}));
// src/gateway/app/appMarkdown.ts
function zv(e) {
	return Bv.element(Bv.parse(e));
}
var Bv, Vv = G((() => {
	Bv = Zn({
		markdown: {
			math: !1,
			breaks: !1,
			escapeHtml: !0,
			insights: !1,
			extensions: { inert: !0 }
		},
		components: {},
		urlTransform: () => ""
	});
}));
// src/gateway/executorCatalog.ts
function Hv(e, t) {
	let n = new URL(e, Jv);
	return t && (n.search = new URLSearchParams({
		name: t.name,
		commit: t.commit
	}).toString()), n;
}
function Uv(e) {
	let { name: t, commit: n, reference: r } = e;
	return !n || !Xv.test(t) || !Zv.test(n) || r !== Hv("source", {
		name: t,
		commit: n
	}).href ? null : "https://executor.sh/explore/" + t.slice(1);
}
async function Wv(e, t, n) {
	try {
		let r = await fetch(e, {
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error",
			signal: t
		});
		if (!r.ok) return {
			ok: !1,
			error: {
				kind: "unavailable",
				status: r.status,
				message: `Executor could not provide this resource (HTTP ${r.status}).`
			}
		};
		let i = await r.json();
		try {
			return {
				ok: !0,
				data: n(i)
			};
		} catch (t) {
			return {
				ok: !1,
				error: {
					kind: "drift",
					path: e.pathname,
					message: "Executor returned an unexpected response.",
					cause: t
				}
			};
		}
	} catch (e) {
		return {
			ok: !1,
			error: {
				kind: "unavailable",
				message: "Could not read this from Executor.",
				cause: e
			}
		};
	}
}
async function Gv(e, t) {
	let n = await Wv(Hv("source", e), t, V.decodeUnknownSync($v));
	return n.ok && (n.data.publication.name !== e.name || n.data.publication.commit !== e.commit) ? {
		ok: !1,
		error: {
			kind: "drift",
			path: "source",
			message: "The published revision changed. Reopen the catalog to review it."
		}
	} : n;
}
async function Kv(e, t) {
	let n = new URL(encodeURIComponent(e.id) + ".json", Yv), r = await Wv(n, t, V.decodeUnknownSync(ey));
	return r.ok && r.data.package !== e.package ? {
		ok: !1,
		error: {
			kind: "drift",
			path: n.pathname,
			message: "The published source does not match this catalog entry."
		}
	} : r;
}
function qv(e) {
	let t = e.find((e) => /^readme\.(md|markdown)$/i.test(e.path));
	return {
		readme: t && iy(t)?.trim() || void 0,
		skills: e.flatMap((e) => {
			let t = /^skills\/([^/]+)\/SKILL\.md$/.exec(e.path)?.[1], n = iy(e);
			return t && n !== void 0 ? [{
				name: t,
				content: n
			}] : [];
		})
	};
}
var Jv, Yv, Xv, Zv, Qv, $v, ey, ty, ny, ry, iy, ay = G((() => {
	b_(), Jv = "https://api.executor.sh/api/registry/", Yv = "https://catalog.executor.sh/apps/", Xv = /^@[a-z0-9][a-z0-9.-]{0,119}\/[a-z0-9][a-z0-9-]{0,62}$/u, Zv = /^[a-f0-9]{40}$/u, Qv = V.Struct({
		name: V.String.check(V.isPattern(Xv)),
		commit: V.String.check(V.isPattern(Zv)),
		description: V.String,
		title: V.optionalKey(V.String),
		publishedAt: V.optionalKey(V.String)
	}), $v = V.Struct({
		publication: Qv,
		files: V.NonEmptyArray(p_)
	}), ey = V.Struct({
		package: V.String,
		files: V.NonEmptyArray(p_)
	}), ty = (e) => Wv(Hv("apps"), e, V.decodeUnknownSync(V.Array(Qv))), ny = (e, t) => Wv(Hv("icon", e), t, V.decodeUnknownSync(V.Struct({ src: V.String }))), ry = (e) => !URL.canParse(e.id), iy = (e) => "content" in e && !e.encoding ? e.content : void 0;
}));
// src/gateway/CatalogReview.tsx
function oy({ preview: e, children: t }) {
	return /* @__PURE__ */ R("div", {
		className: "flex min-h-full flex-col-reverse justify-end gap-6 lg:h-full lg:flex-row lg:justify-start",
		children: [/* @__PURE__ */ L("div", {
			className: "flex min-w-0 flex-col lg:min-h-0 lg:flex-1",
			children: e
		}), /* @__PURE__ */ L("div", {
			className: "shrink-0 lg:w-72 lg:overflow-y-auto",
			children: t
		})]
	});
}
function sy({ files: e }) {
	let [{ readme: t, skills: n }] = _(() => qv(e)), [r, i] = _(t ? "About" : "Source"), a = [
		...t ? [{
			id: "About",
			label: "About"
		}] : [],
		...n.length ? [{
			id: "Skills",
			label: `Skills (${n.length})`
		}] : [],
		{
			id: "Source",
			label: `Source (${e.length})`
		}
	];
	return /* @__PURE__ */ R("section", {
		"aria-label": "App preview",
		className: "flex min-h-0 flex-1 flex-col gap-3",
		children: [/* @__PURE__ */ L(rr, {
			"aria-label": "Preview",
			className: "shrink-0",
			value: [r],
			onValueChange: ([e]) => {
				let t = a.find((t) => t.id === e);
				t && i(t.id);
			},
			children: a.map((e) => /* @__PURE__ */ L(ir, {
				value: e.id,
				children: e.label
			}, e.id))
		}), r === "Source" ? /* @__PURE__ */ L(ly, { files: e }) : /* @__PURE__ */ L("div", {
			className: "min-h-0 flex-1 space-y-4 rounded-lg border p-5 lg:overflow-y-auto lg:overscroll-contain",
			children: r === "About" && t ? /* @__PURE__ */ L(cy, { text: t }) : n.map((e) => /* @__PURE__ */ R("details", { children: [/* @__PURE__ */ L("summary", {
				className: "cursor-pointer font-medium wrap-anywhere",
				children: e.name
			}), /* @__PURE__ */ L("div", {
				className: "pt-3",
				children: /* @__PURE__ */ L(cy, { text: tr(e.content) })
			})] }, e.name))
		}, r)]
	});
}
function cy({ text: e }) {
	return /* @__PURE__ */ L("article", {
		className: "chat-markdown max-w-3xl text-sm leading-relaxed wrap-anywhere",
		children: zv(e)
	});
}
function ly({ files: e }) {
	let [t, n] = _(), r = e.find((e) => e.path === t);
	return /* @__PURE__ */ L($n, {
		paths: e.map((e) => e.path),
		path: r?.path,
		onBrowse: () => n(void 0),
		onSelect: n,
		label: "App files",
		children: r ? "content" in r && !r.encoding ? /* @__PURE__ */ L(er, {
			root: "Files",
			file: {
				path: r.path,
				contents: r.content
			}
		}, r.path) : /* @__PURE__ */ L("p", {
			className: "p-4 text-muted-foreground",
			children: "Binary or externally stored file. Preview unavailable."
		}) : null
	});
}
var uy = G((() => {
	Vv(), ay();
}));
// src/gateway/CommunityCatalog.tsx
function dy({ origin: e }) {
	let t = Uv(e);
	return /* @__PURE__ */ R("div", {
		className: "flex flex-wrap items-center gap-2 break-all text-xs text-muted-foreground",
		children: [
			/* @__PURE__ */ R("span", { children: [t ? "Executor Community · " : "From ", e.name] }),
			e.commit && /* @__PURE__ */ L("code", { children: e.commit.slice(0, 8) }),
			t && /* @__PURE__ */ R(P, {
				size: "sm",
				variant: "ghost",
				onClick: async () => {
					try {
						await k().shell.openExternal(t);
					} catch {
						U.add({
							type: "error",
							title: "Could not open the original listing."
						});
					}
				},
				children: ["View original ", /* @__PURE__ */ L(ma, { className: "size-3" })]
			})
		]
	});
}
function fy({ entry: e }) {
	let [t] = _(() => z.make(H.promise((t) => ny(e, t)))), n = se(t), r = n._tag === "Success" && n.value.ok ? n.value.data.src : void 0, i = r?.startsWith("data:") && Nm(r) ? r : void 0;
	return /* @__PURE__ */ L(hv, { source: i ? {
		kind: "image",
		light: i,
		dark: i
	} : { kind: "generic" } });
}
function py(e) {
	return e.title?.trim() || e.name.split("/")[1] || e.name;
}
function my({ entry: e, installing: t, error: n, install: r }) {
	let [i, a] = _(py(e)), [o, s] = _(!1), c = e.name.split("/")[0];
	return /* @__PURE__ */ L(Z0, {
		load: (t) => Gv(e, t),
		children: ({ files: l }) => /* @__PURE__ */ L(oy, {
			preview: /* @__PURE__ */ L(sy, { files: l }),
			children: /* @__PURE__ */ R("form", {
				className: "space-y-4",
				onSubmit: (e) => {
					e.preventDefault(), !t && o && i.trim() && r(i.trim());
				},
				children: [
					/* @__PURE__ */ R("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ L(fy, { entry: e }), /* @__PURE__ */ R("div", {
							className: "min-w-0 wrap-anywhere",
							children: [/* @__PURE__ */ L("h3", {
								className: "font-medium",
								children: py(e)
							}), /* @__PURE__ */ L("p", {
								className: "text-xs text-muted-foreground",
								children: e.name
							})]
						})]
					}),
					e.description && /* @__PURE__ */ L("p", {
						className: "text-muted-foreground wrap-anywhere",
						children: e.description
					}),
					/* @__PURE__ */ R("div", {
						className: "text-xs text-muted-foreground",
						children: [
							e.publishedAt && /* @__PURE__ */ R("p", { children: ["Published ", new Date(e.publishedAt).toLocaleDateString()] }),
							"Revision ",
							/* @__PURE__ */ L("code", {
								className: "break-all",
								children: e.commit
							})
						]
					}),
					/* @__PURE__ */ R("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ L(Oe, {
							htmlFor: "community-app-name",
							children: "App name"
						}), /* @__PURE__ */ L(B, {
							id: "community-app-name",
							value: i,
							disabled: t,
							onChange: (e) => a(e.target.value)
						})]
					}),
					/* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: "This deploys an independent copy of third-party code in your Fide workspace. It can use accounts you connect. Updates from the publisher won’t apply automatically."
					}),
					/* @__PURE__ */ R("label", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ L(En, {
							checked: o,
							disabled: t,
							onCheckedChange: (e) => s(e === !0)
						}), /* @__PURE__ */ R("span", {
							className: "wrap-anywhere",
							children: [
								"I trust this code from ",
								c,
								"."
							]
						})]
					}),
					n && /* @__PURE__ */ L("p", {
						role: "alert",
						className: "text-destructive wrap-anywhere",
						children: n
					}),
					/* @__PURE__ */ L(P, {
						type: "submit",
						size: "sm",
						disabled: t || !o || !i.trim(),
						children: t ? "Installing…" : "Install and deploy"
					})
				]
			})
		})
	});
}
function hy({ query: e, onSelect: t }) {
	let n = e.trim().toLowerCase();
	return /* @__PURE__ */ L(Z0, {
		load: ty,
		children: (r) => /* @__PURE__ */ L(Fv, {
			items: r.filter((e) => [
				e.name,
				e.title,
				e.description
			].some((e) => e?.toLowerCase().includes(n))),
			empty: n ? `No community apps match “${e.trim()}”.` : "No community apps yet.",
			children: (e) => /* @__PURE__ */ L(Iv, {
				icon: /* @__PURE__ */ L(fy, { entry: e }),
				name: py(e),
				detail: e.name.split("/")[0],
				description: e.description,
				onSelect: () => t(e)
			}, e.name + e.commit)
		}, n)
	});
}
var gy = G((() => {
	J(), nv(), Rv(), uy(), ay(), _v(), Vm();
}));
// src/gateway/GatewayDialogHeading.tsx
function _y({ name: e, beforeLeaveWorkspace: t, onClose: n, busy: r, children: i }) {
	let a = by[e];
	return /* @__PURE__ */ L(j, {
		icon: /* @__PURE__ */ L(a, {
			"aria-hidden": !0,
			className: "size-5 shrink-0"
		}),
		title: e,
		description: "Switching workspaces closes this dialog.",
		footer: /* @__PURE__ */ L("footer", {
			className: "mt-auto flex h-12 shrink-0 items-center border-t px-3",
			children: /* @__PURE__ */ L(E0, {
				beforeLeaveWorkspace: t,
				fullWidth: !0,
				disabled: r ?? !1,
				onLeaveWorkspace: n
			})
		}),
		children: i
	});
}
function vy({ kind: e, picker: t, section: n, detail: r, actions: i, busy: a }) {
	return /* @__PURE__ */ R("header", {
		className: "@container/heading flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 border-b ps-5 pe-2",
		children: [
			/* @__PURE__ */ R(fr, {
				ariaLabel: `${e} breadcrumb`,
				className: "flex-1",
				children: [
					/* @__PURE__ */ L(pr, {
						className: t ? "shrink" : "shrink-0",
						children: t ?? /* @__PURE__ */ L(hr, { children: e })
					}),
					/* @__PURE__ */ L(mr, {}),
					/* @__PURE__ */ L(pr, {
						current: !r,
						className: "shrink-0",
						children: r ? /* @__PURE__ */ L("button", {
							type: "button",
							className: "cursor-pointer hover:text-foreground hover:underline",
							onClick: r.onBack,
							children: n
						}) : n
					}),
					r && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(mr, {}), /* @__PURE__ */ L(pr, {
						current: !0,
						children: /* @__PURE__ */ L(hr, { children: r.name })
					})] })
				]
			}),
			i && /* @__PURE__ */ L("div", {
				className: "ms-auto flex shrink-0 items-center @max-[34rem]/heading:order-last @max-[34rem]/heading:w-full @max-[34rem]/heading:justify-end @max-[34rem]/heading:pb-2",
				children: i
			}),
			/* @__PURE__ */ L("div", {
				className: "flex h-11 shrink-0 items-center",
				children: !a && /* @__PURE__ */ L(qe, {})
			})
		]
	});
}
function yy({ kind: e, items: t, current: n, renderIcon: r, disabled: i = !1, onSelect: a }) {
	let o = (e) => /* @__PURE__ */ R(I, { children: [r(e), /* @__PURE__ */ L("span", {
		className: "truncate",
		children: e.name
	})] });
	return /* @__PURE__ */ R(ar, {
		items: t,
		value: n,
		itemToStringLabel: (e) => e.name,
		itemToStringValue: (e) => e.id ?? "",
		isItemEqualToValue: (e, t) => e.id === t.id,
		onValueChange: (e) => {
			e && e.id !== n.id && a(e);
		},
		disabled: i,
		autoHighlight: !0,
		children: [/* @__PURE__ */ R(dr, {
			"aria-label": `Switch ${e}, current ${e} ${n.name}`,
			render: /* @__PURE__ */ L(P, {
				variant: "ghost",
				size: "sm",
				className: "min-w-0 max-w-full"
			}),
			children: [o(n), /* @__PURE__ */ L(Vi, {
				"aria-hidden": !0,
				className: "size-3.5 shrink-0"
			})]
		}), /* @__PURE__ */ R(lr, {
			className: "flex w-64 flex-col",
			children: [
				/* @__PURE__ */ L(ur, { placeholder: `Search ${e}s…` }),
				/* @__PURE__ */ R(or, { children: [
					"No matching ",
					e,
					"s"
				] }),
				/* @__PURE__ */ L(cr, {
					scrollAreaClassName: "max-h-64",
					children: (e) => /* @__PURE__ */ L(sr, {
						value: e,
						children: o(e)
					}, e.id)
				})
			]
		})]
	});
}
var by, xy = G((() => {
	J(), k0(), by = {
		App: qa,
		"App catalog": Io,
		"Workspace server": ao
	};
}));
// src/gateway/AppCatalogDialog.tsx
function Sy({ entry: e, installing: t, error: n, install: r }) {
	let [i, a] = _(e.name);
	return /* @__PURE__ */ L(oy, {
		preview: ry(e) ? /* @__PURE__ */ L(Z0, {
			load: (t) => Kv(e, t),
			children: ({ files: e }) => /* @__PURE__ */ L(sy, { files: e })
		}) : /* @__PURE__ */ L(tv, { children: "Your gateway generates this app, so there is no published source to preview." }),
		children: /* @__PURE__ */ R("form", {
			className: "space-y-4",
			onSubmit: (e) => {
				e.preventDefault(), !t && i.trim() && r(i.trim());
			},
			children: [
				/* @__PURE__ */ R("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ L(hv, { source: Rm(e) }), /* @__PURE__ */ R("div", {
						className: "min-w-0 space-y-1.5",
						children: [/* @__PURE__ */ L("h3", {
							className: "font-medium wrap-anywhere",
							children: e.name
						}), /* @__PURE__ */ R("div", {
							className: "flex flex-wrap gap-1.5",
							children: [e.category && /* @__PURE__ */ L(Ke, {
								variant: "outline",
								size: "sm",
								children: e.category
							}), e.auth.map((e) => /* @__PURE__ */ L(Ke, {
								variant: "outline",
								size: "sm",
								children: e.kind === "oauth2" ? "OAuth" : e.label || "API key"
							}, e.method))]
						})]
					})]
				}),
				e.description && /* @__PURE__ */ L("p", {
					className: "text-muted-foreground wrap-anywhere",
					children: e.description
				}),
				/* @__PURE__ */ R("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ L(Oe, {
							htmlFor: "catalog-app-name",
							children: "App name"
						}),
						/* @__PURE__ */ L(B, {
							id: "catalog-app-name",
							required: !0,
							value: i,
							disabled: t,
							onChange: (e) => a(e.target.value)
						}),
						/* @__PURE__ */ L("p", {
							className: "text-xs text-muted-foreground",
							children: "Choose a unique name in your workspace. After installing, connect an account to see the exact tools it can use."
						})
					]
				}),
				n && /* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-destructive wrap-anywhere",
					children: n
				}),
				/* @__PURE__ */ L(P, {
					type: "submit",
					size: "sm",
					disabled: t || !i.trim(),
					children: t ? "Installing…" : "Install app"
				})
			]
		})
	});
}
function Cy({ workspacePublicId: e, catalog: t, onClose: n, onInstalled: r }) {
	let [i, a] = _("Official"), [o, s] = Mv("catalogSearch", ""), [c, l] = _(), [u, d] = _(!1), [f, p] = _(null), m = (e) => {
		u || (p(null), l(e));
	}, h = async (e) => {
		d(!0), p(null);
		let t = await e();
		d(!1), t.ok ? (U.add({
			type: "success",
			title: `Installed ${t.data.name}`
		}), r(), n()) : p(Qh(t.error));
	}, g = o.trim();
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			!e && !u && n();
		},
		children: /* @__PURE__ */ L(Xe, { children: /* @__PURE__ */ R("div", {
			className: "flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row",
			children: [/* @__PURE__ */ L(_y, {
				name: "App catalog",
				onClose: n,
				busy: u,
				children: /* @__PURE__ */ L("nav", {
					"aria-label": "Catalog sources",
					className: "flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap",
					children: Object.keys(wy).map((e) => {
						let t = wy[e].icon;
						return /* @__PURE__ */ L(A, {
							active: i === e,
							label: e,
							icon: /* @__PURE__ */ L(t, {}),
							onSelect: () => {
								u || (m(void 0), a(e));
							}
						}, e);
					})
				})
			}), /* @__PURE__ */ R("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ L(vy, {
						kind: "App catalog",
						section: i,
						busy: u,
						detail: c && {
							name: c.source === "Official" ? c.entry.name : py(c.entry),
							onBack: () => m(void 0)
						}
					}),
					c && /* @__PURE__ */ L("div", {
						className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
						children: c.source === "Official" ? /* @__PURE__ */ L(Sy, {
							entry: c.entry,
							installing: u,
							error: f,
							install: (t) => void h(() => Z.installCatalogApp(e, {
								entry: c.entry.id,
								name: t
							}))
						}) : /* @__PURE__ */ L(my, {
							entry: c.entry,
							installing: u,
							error: f,
							install: (t) => void h(() => Z.installCommunityApp(e, t, c.entry))
						})
					}),
					/* @__PURE__ */ R("div", {
						className: c ? "hidden" : "flex min-h-0 flex-1 flex-col",
						children: [/* @__PURE__ */ R("div", {
							className: "shrink-0 space-y-3 px-5 pt-5 pb-4 md:px-8",
							children: [/* @__PURE__ */ L("p", {
								className: "text-muted-foreground",
								children: wy[i].description
							}), /* @__PURE__ */ L(B, {
								type: "search",
								placeholder: "Search apps…",
								"aria-label": `Search ${i.toLowerCase()} apps`,
								value: o,
								onChange: (e) => s(e.target.value)
							})]
						}), /* @__PURE__ */ L("div", {
							className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 md:px-8 md:pb-8",
							children: i === "Official" ? /* @__PURE__ */ L(Fv, {
								items: Eg(t, o),
								empty: t.length ? `No official apps match “${g}”.` : "No catalog apps are available from the gateway right now.",
								children: (e) => /* @__PURE__ */ L(Iv, {
									icon: /* @__PURE__ */ L(hv, { source: Rm(e) }),
									name: e.name,
									detail: e.category,
									description: e.description,
									onSelect: () => m({
										source: "Official",
										entry: e
									})
								}, e.id)
							}, g) : /* @__PURE__ */ L(hy, {
								query: o,
								onSelect: (e) => m({
									source: "Community",
									entry: e
								})
							})
						}, i)]
					})
				]
			})]
		}) })
	});
}
var wy, Ty = G((() => {
	J(), Pv(), nv(), Rv(), uy(), gy(), ay(), Ag(), _v(), Vm(), B_(), xy(), wy = {
		Official: {
			icon: bi,
			description: "Hosted integrations available for your workspace."
		},
		Community: {
			icon: Jo,
			description: "Third-party apps published on Executor. Review the source before installing."
		}
	};
}));
// src/gateway/gatewayClients.logic.ts
function Ey(e) {
	switch (e.kind) {
		case "all": return "Full access";
		case "tools": return `Selected tools in ${e.apps} ${e.apps === 1 ? "app" : "apps"}`;
		case "connection": return e.name;
		case "api": return "Gateway API";
		case "desktop": return "Desktop sign-in";
	}
}
function Dy(e) {
	return e.name?.trim() || "Unnamed MCP client";
}
function Oy(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = r.environment, i = e ? `${Dy(r)} · ${t?.get(e.id) ?? e.label}` : Dy(r);
		n.set(i, [...n.get(i) ?? [], r]);
	}
	let r = /* @__PURE__ */ new Map();
	for (let [e, t] of n) {
		if (t.length === 1) {
			r.set(t[0].id, e);
			continue;
		}
		let n = /* @__PURE__ */ new Map();
		for (let r of t) {
			let t = r.environment ? e : `${e} (${Ey(r.access)})`;
			n.set(t, [...n.get(t) ?? [], r]);
		}
		for (let [e, t] of n) t.length === 1 ? r.set(t[0].id, e) : [...t].toSorted((e, t) => e.connectedAt.localeCompare(t.connectedAt) || e.id.localeCompare(t.id)).forEach((t, n) => r.set(t.id, `${e} #${n + 1}`));
	}
	return r;
}
function ky(e, t) {
	return e.filter(({ access: e }) => t.kind === "full" ? e.kind === "all" : t.kind === "connection" ? e.kind === "connection" && e.connection === t.id : e.kind !== "all" && (e.kind !== "connection" || !t.ids.has(e.connection)));
}
// ../../node_modules/.pnpm/@noble+hashes@1.8.0/node_modules/@noble/hashes/esm/utils.js
function Ay(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function jy(e, ...t) {
	if (!Ay(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function My(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Ny(e, t) {
	jy(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function Py(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function Fy(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Iy(e, t) {
	return e << 32 - t | e >>> t;
}
function Ly(e) {
	if (jy(e), Vy) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += Hy[e[n]];
	return t;
}
function Ry(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function zy(e) {
	return typeof e == "string" && (e = Ry(e)), jy(e), e;
}
function By(e) {
	let t = (t) => e().update(zy(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
var Vy, Hy, Uy, Wy = G((() => {
	Vy = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Hy = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), Uy = class {};
}));
// ../../node_modules/.pnpm/@noble+hashes@1.8.0/node_modules/@noble/hashes/esm/_md.js
function Gy(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Ky(e, t, n) {
	return e & t ^ ~e & n;
}
function qy(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var Jy, Yy, Xy = G((() => {
	Wy(), Jy = class extends Uy {
		constructor(e, t, n, r) {
			super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = Fy(this.buffer);
		}
		update(e) {
			My(this), e = zy(e), jy(e);
			let { view: t, buffer: n, blockLen: r } = this, i = e.length;
			for (let a = 0; a < i;) {
				let o = Math.min(r - this.pos, i - a);
				if (o === r) {
					let t = Fy(e);
					for (; r <= i - a; a += r) this.process(t, a);
				} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			}
			return this.length += e.length, this.roundClean(), this;
		}
		digestInto(e) {
			My(this), Ny(e, this), this.finished = !0;
			let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
			t[a++] = 128, Py(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
			for (let e = a; e < r; e++) t[e] = 0;
			Gy(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
			let o = Fy(e), s = this.outputLen;
			if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
			let c = s / 4, l = this.get();
			if (c > l.length) throw Error("_sha2: outputLen bigger than state");
			for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
		}
		digest() {
			let { buffer: e, outputLen: t } = this;
			this.digestInto(e);
			let n = e.slice(0, t);
			return this.destroy(), n;
		}
		_cloneInto(e) {
			e ||= new this.constructor(), e.set(...this.get());
			let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
			return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
		}
		clone() {
			return this._cloneInto();
		}
	}, Yy = /* @__PURE__ */ Uint32Array.from([
		0x6a09e667,
		0xbb67ae85,
		0x3c6ef372,
		0xa54ff53a,
		0x510e527f,
		0x9b05688c,
		528734635,
		0x5be0cd19
	]);
})), Zy, Qy, $y, e2, t2 = G((() => {
	Xy(), Wy(), Zy = /* @__PURE__ */ Uint32Array.from([
		0x428a2f98,
		0x71374491,
		0xb5c0fbcf,
		0xe9b5dba5,
		961987163,
		0x59f111f1,
		0x923f82a4,
		0xab1c5ed5,
		0xd807aa98,
		310598401,
		607225278,
		0x550c7dc3,
		0x72be5d74,
		0x80deb1fe,
		0x9bdc06a7,
		0xc19bf174,
		0xe49b69c1,
		0xefbe4786,
		0xfc19dc6,
		604807628,
		770255983,
		0x4a7484aa,
		0x5cb0a9dc,
		0x76f988da,
		0x983e5152,
		0xa831c66d,
		0xb00327c8,
		0xbf597fc7,
		0xc6e00bf3,
		0xd5a79147,
		0x6ca6351,
		338241895,
		666307205,
		773529912,
		0x4d2c6dfc,
		0x53380d13,
		0x650a7354,
		0x766a0abb,
		0x81c2c92e,
		0x92722c85,
		0xa2bfe8a1,
		0xa81a664b,
		0xc24b8b70,
		0xc76c51a3,
		0xd192e819,
		0xd6990624,
		0xf40e3585,
		275423344,
		430227734,
		506948616,
		659060556,
		883997877,
		958139571,
		0x4ed8aa4a,
		0x5b9cca4f,
		0x682e6ff3,
		0x748f82ee,
		0x78a5636f,
		0x84c87814,
		0x8cc70208,
		0x90befffa,
		0xa4506ceb,
		0xbef9a3f7,
		0xc67178f2
	]), Qy = /* @__PURE__ */ new Uint32Array(64), $y = class extends Jy {
		constructor(e = 32) {
			super(64, e, 8, !1), this.A = Yy[0] | 0, this.B = Yy[1] | 0, this.C = Yy[2] | 0, this.D = Yy[3] | 0, this.E = Yy[4] | 0, this.F = Yy[5] | 0, this.G = Yy[6] | 0, this.H = Yy[7] | 0;
		}
		get() {
			let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
			return [
				e,
				t,
				n,
				r,
				i,
				a,
				o,
				s
			];
		}
		set(e, t, n, r, i, a, o, s) {
			this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
		}
		process(e, t) {
			for (let n = 0; n < 16; n++, t += 4) Qy[n] = e.getUint32(t, !1);
			for (let e = 16; e < 64; e++) {
				let t = Qy[e - 15], n = Qy[e - 2], r = Iy(t, 7) ^ Iy(t, 18) ^ t >>> 3, i = Iy(n, 17) ^ Iy(n, 19) ^ n >>> 10;
				Qy[e] = i + Qy[e - 7] + r + Qy[e - 16] | 0;
			}
			let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
			for (let e = 0; e < 64; e++) {
				let t = Iy(o, 6) ^ Iy(o, 11) ^ Iy(o, 25), u = l + t + Ky(o, s, c) + Zy[e] + Qy[e] | 0, d = (Iy(n, 2) ^ Iy(n, 13) ^ Iy(n, 22)) + qy(n, r, i) | 0;
				l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
			}
			n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
		}
		roundClean() {
			Py(Qy);
		}
		destroy() {
			this.set(0, 0, 0, 0, 0, 0, 0, 0), Py(this.buffer);
		}
	}, e2 = /* @__PURE__ */ By(() => new $y());
}));
// src/gateway/manageProjects.logic.ts
function n2(e, t) {
	let n = new TextEncoder().encode(JSON.stringify([e, t]));
	return "fide-" + Ly(e2(n).slice(0, 12));
}
function r2(e, t) {
	return e.type === "http" && e.url === t && !e.headers.length && !e.oauth;
}
function i2(e, t, n, r, i) {
	if (r2(i.transport, t + "/mcp")) return r === n2(e, null) ? {
		id: null,
		name: _2
	} : n.find((t) => r === n2(e, t.id));
}
function a2(e, t, n, r) {
	return e ? !t || n?.unavailable === "labs-off" ? "Gateway off" : n ? n.unavailable || n.signIn === "unreachable" ? "Unavailable" : n.signIn === "signed-in" ? "Signed in" : n.signIn === "signed-out" ? "Signed out" : "Sign-in unavailable" : r ? "Checking…" : "Status unavailable" : "Not assigned";
}
function o2(e, t, n) {
	let r = s2(e, t, n);
	return r === "disabled" ? null : r;
}
function s2(e, t, n) {
	let r = e.mcpServers[t], i = [], a = [r];
	for (let [n, r] of Object.entries(e.projectSettingsOverrides)) {
		let e = r.mcpServers?.[t];
		if (e) {
			if (!e.transport) return null;
			a.push({
				enabled: e.enabled,
				transport: e.transport
			}), i.push(at.make(n));
		}
	}
	if (r && i.length) return null;
	let o = 0;
	for (let e of a) if (e) {
		if (!r2(e.transport, n)) return null;
		e.enabled || o++;
	}
	return o ? o === (r ? 1 : i.length) ? "disabled" : null : r ? "all" : i;
}
function c2(e, t, n) {
	return ky(e, n === null ? { kind: "full" } : {
		kind: "connection",
		id: n
	}).filter((e) => e.environment?.id === t).map((e) => e.id);
}
async function l2(e) {
	let { name: t, url: n, before: r, current: i, saved: a, grantIds: o } = e;
	function s() {
		let e = i(), a = e && o2(e, t, n);
		if (!a || !u2(r, a)) throw Error("Assignments changed. Review project access before retrying.");
	}
	if (s(), !a) {
		await e.signOut(), s();
		let r = s2(await e.save(), t, n);
		if (!Array.isArray(r) || r.length !== 0) throw Error("Project access changed. Review the assignments before removing access.");
		o.length && e.onSaved();
	}
	o.length && await e.revoke(o);
}
function u2(e, t) {
	return e === "all" || t === "all" ? e === t : e.length === t.length && e.every((e) => t.includes(e));
}
function d2(e, t, n, r, i) {
	let a = {
		enabled: !0,
		transport: {
			type: "http",
			url: n,
			headers: []
		}
	}, o = r === "all" ? [] : r, s = i === "all" ? [] : i, c = Object.fromEntries([.../* @__PURE__ */ new Set([...o, ...s])].filter((e) => o.includes(e) !== s.includes(e)).map((n) => {
		let { mcpServers: r, ...i } = e.projectSettingsOverrides[n] ?? {}, o = { ...r };
		s.includes(n) ? o[t] = a : delete o[t];
		let c = Object.keys(o).length ? {
			...i,
			mcpServers: o
		} : i;
		return [n, Object.keys(c).length ? c : null];
	}));
	return {
		...r !== i && (r === "all" || i === "all") ? { mcpServers: { [t]: i === "all" ? a : null } } : {},
		...Object.keys(c).length ? { projectSettingsOverrides: c } : {}
	};
}
function f2(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let { environmentId: i, label: a, selection: o } of e) for (let e of o === "all" ? ["all"] : o) {
		let o = (t) => t.environmentId === i && t.id === e, s = t.find((e) => e.memberProjects.some(o)), c = e === "all" ? "all" : s ? `group:${s.projectKey}` : `${i}:${e}`, l = r.get(c) ?? {
			key: c,
			name: e === "all" ? "All projects" : s?.displayName ?? "Unknown project",
			project: s?.memberProjects.find(o),
			environments: [],
			current: !1
		};
		l.environments.includes(a) || l.environments.push(a), l.current ||= n(i, e), r.set(c, l);
	}
	return [...r.values()].toSorted((e, t) => Number(t.current) - Number(e.current) || Number(t.key === "all") - Number(e.key === "all") || e.name.localeCompare(t.name));
}
function p2(e, t) {
	let n = [], r = [], i = [];
	for (let a of e) t && a.environmentId !== t ? a.selected && i.push(a) : a.matches ? n.push(a) : a.selected && r.push(a);
	return {
		visible: n,
		outsideSearch: r,
		otherEnvironments: i
	};
}
function m2(e, t, n, r) {
	if (r) return e === "all" ? e : [.../* @__PURE__ */ new Set([...e, ...t])];
	let i = new Set(t);
	return (e === "all" ? [...n] : e).filter((e) => !i.has(e));
}
async function h2(e, t) {
	let n = await Promise.allSettled(e.map(async (e) => t(e))), r = /* @__PURE__ */ new Map();
	return n.forEach((t, n) => {
		t.status === "rejected" && r.set(e[n], t.reason instanceof Error ? t.reason.message : "Could not save changes. Try again.");
	}), r;
}
async function g2(e) {
	let { signal: t, check: n, authorize: r } = e;
	if (t.throwIfAborted(), !(e.previouslySaved && await n() === "signed-in")) {
		for (let i = 0; i < 2; i++) if (t.throwIfAborted(), await r() === "complete" || (t.throwIfAborted(), e.onRecovery(), await n() === "signed-in")) return;
		throw Error("T3 lost its connection during sign-in. Retry when the environment is online.");
	}
}
var _2, v2, y2, b2 = G((() => {
	t2(), Wy(), _2 = "Full access", v2 = V.is(V.Union([rt, nt])), y2 = (e) => it(e) || v2(je.squash(e));
}));
// src/gateway/useEnvironmentAssignment.ts
function x2(e, t) {
	return u2(e, t) ? null : {
		before: e,
		selection: t,
		confirmed: !1,
		saved: !1
	};
}
function S2(e, t, n) {
	let r = n === "all" || !!n?.length, i = n === "all" ? void 0 : n?.[0], a = Xt(r && t ? Zt.mcpGatewayServers({
		environmentId: t,
		input: i ? { projectId: i } : {}
	}) : null, Gt()), o = a.data?.servers.find((t) => t.name === e), s = o?.signIn, c = a.data?.enabled ?? !0;
	return {
		status: a,
		signIn: s,
		stateLabel: a2(r, c, o, a.isPending),
		first: i,
		gatewayEnabled: c
	};
}
function C2({ workspace: e, connection: t, environmentId: n, label: r, name: i, url: a, settings: o, projectOverrides: s, current: c, before: u }) {
	let d = Gt(), f = l(ie), p = tn(Zt.mcpGatewaySignInStart, { reportFailure: !1 }), m = tn(Zt.mcpGatewaySignInComplete, { reportFailure: !1 }), h = se(Zt.mcpGatewaySignInStart.permissionAtom(n)), g = $t(n, Nt), _ = Jt(n), v = tn(Zt.mcpGatewaySignOut, { reportFailure: !1 }), y = u === "all" || u.length > 0, { status: b, signIn: x, stateLabel: S, first: C } = S2(i, n, u);
	function w(e, n) {
		let r = e?.selection ?? c, l = e?.saved ?? !1, d = r === "all", f = d ? [] : r, p = !d && !f.length, m = !u2(u, r), v = !p && (!y || x === "signed-out" || l), S = d2(o, i, a, u, r), C = Object.keys(S.projectSettingsOverrides ?? {}).map((e) => `projectSettingsOverrides.${e}.mcpServers.${i}`);
		S.mcpServers && C.push(`mcpServers.${i}`);
		let w = !h || !g ? "You need permission to manage servers and settings on this environment." : !n && !u2(u, c) ? "Assignments changed elsewhere. Discard your changes and try again." : !s && S.projectSettingsOverrides ? "This environment only supports All projects." : C.some((e) => Pt(_, e)) ? `Managed by ${_?.organization ?? ""}.` : y && !p && !l && x !== "signed-in" && x !== "signed-out" && !b.isPending ? b.error ?? "Could not check the server on this environment." : void 0;
		return {
			before: u,
			selection: r,
			hasAssignment: y,
			saved: l,
			all: d,
			projectIds: f,
			removing: p,
			changed: m,
			needsApproval: v,
			patch: S,
			blocked: w,
			confirmAll: t === "full" && d && !!e
		};
	}
	async function T(o, { update: s, signal: c, busy: l }) {
		let { selection: h, saved: g, projectIds: _, removing: b, changed: S, needsApproval: T, blocked: E, confirmAll: D } = w(o, l);
		if (E) throw Error(E);
		if (D && !o.confirmed) throw Error("Confirm Full access before saving.");
		if (!b && y && !g && x !== "signed-in" && x !== "signed-out") throw Error("Checking sign-in. Retry when ready.");
		async function O() {
			let e = await Qt(n, (e) => d2(e, i, a, u, h), d);
			if (e._tag === "Failure") throw Error(Yt(e.cause, d));
			return e.value.settings;
		}
		if (b) return l2({
			name: i,
			url: a,
			before: u,
			saved: g,
			grantIds: o.grantIds ?? [],
			current: () => f.get(Zt.configValueAtom(n))?.settings,
			signOut: async () => {
				let e = await v({
					environmentId: n,
					input: {
						server: i,
						...C ? { projectId: C } : {}
					}
				});
				if (e._tag === "Failure") throw Error(Yt(e.cause, d));
			},
			save: O,
			onSaved: () => s({
				...o,
				before: h,
				saved: !0
			}),
			revoke: async (r) => {
				await M_({
					workspace: e.publicId,
					environmentId: n,
					connection: t === "full" ? null : t.id,
					grantIds: r
				}, c).finally(() => U_(e.publicId));
			}
		});
		if (!g && S && await O(), !T) return;
		let k = {
			before: h,
			selection: h,
			confirmed: o.confirmed,
			saved: !0
		};
		s(k);
		let A = _[0] ? { projectId: _[0] } : {}, j = {
			server: i,
			...A
		};
		await g2({
			signal: c,
			previouslySaved: g,
			onRecovery: () => s({
				...k,
				recovering: !0
			}),
			check: async () => {
				let e = Zt.mcpGatewayServers({
					environmentId: n,
					input: A
				}), t = await H.runPromiseExit(H.suspend(() => (f.refresh(e), sn.getResult(f, e, { suspendOnWaiting: !0 }))).pipe(H.catchCause((e) => H.fail(e)), H.retry({
					times: 2,
					schedule: on.spaced("500 millis"),
					while: y2
				}), H.timeout("12 seconds")), { signal: c });
				if (c.throwIfAborted(), t._tag === "Failure") throw Error("Couldn’t verify sign-in. Retry when the environment is online.");
				let r = f.get(Zt.configValueAtom(n)), o = r && o2(r.settings, i, a);
				if (!o || !u2(o, h)) throw Error("Project access changed. Dismiss this message and review the current selection.");
				let s = t.value.servers.find((e) => e.name === i);
				if (!s || s.unavailable || s.signIn !== "signed-in" && s.signIn !== "signed-out") throw Error("Couldn’t verify sign-in. Check the MCP server and retry.");
				return s.signIn;
			},
			authorize: async () => {
				let i = await p({
					environmentId: n,
					input: j
				});
				if (i._tag === "Failure") {
					if (y2(i.cause)) return "interrupted";
					throw Error(Yt(i.cause, d));
				}
				c.throwIfAborted();
				let a = await j_({
					workspace: e.publicId,
					access: t === "full" ? { fullAccess: !0 } : { connection: t.id },
					authorizationUrl: i.value.authorizationUrl,
					environmentId: n,
					environmentLabel: r
				});
				if (typeof a == "number") throw Error(a === 401 ? "Sign in to Fide again before retrying." : a === 400 ? "Fide didn't recognize this environment's sign-in request." : a === 403 ? "Fide couldn't approve this server. Check your workspace access." : "Fide couldn’t complete approval. Try again.");
				let o = await m({
					environmentId: n,
					input: {
						...j,
						callbackUrl: a
					}
				});
				if (U_(e.publicId), o._tag === "Failure") {
					if (y2(o.cause)) return "interrupted";
					throw Error(`T3 couldn’t finish signing in. ${Yt(o.cause, d)}`);
				}
				return "complete";
			}
		});
	}
	return {
		resolve: w,
		assign: T,
		canSignIn: h,
		canWrite: g,
		signIn: x,
		stateLabel: S,
		checking: b.isPending
	};
}
var w2 = G((() => {
	B_(), r1(), b2();
}));
// src/gateway/ProjectAccess.tsx
function T2() {
	let { environment: e, scope: t } = ot();
	return !e || t.kind !== "project" && t.kind !== "checkout" ? null : {
		environment: e,
		name: t.group.displayName,
		ids: t.members.filter((t) => t.environmentId === e.environmentId).map((e) => e.id)
	};
}
function E2({ clients: e, clientsRefreshing: t, ...n }) {
	let r = T2(), { environments: i } = gr();
	if (!r) return /* @__PURE__ */ L(A2, { ...n });
	let { environment: a, ids: o } = r;
	if (!n.gatewayOrigin) return /* @__PURE__ */ L("span", { children: n.originFailed ? "Couldn’t check" : "Checking…" });
	if (a.connection.phase !== "connected") return /* @__PURE__ */ L("span", { children: "Environment not connected" });
	let s = a.serverConfig;
	if (!s) return /* @__PURE__ */ L("span", { children: "Checking…" });
	if (!o.length) return /* @__PURE__ */ L("span", { children: "Not on this environment" });
	let c = n.gatewayOrigin + "/mcp", l = n2(n.workspace.publicId, n.connection === "full" ? null : n.connection.id), u = s2(s.settings, l, c);
	return u === null ? /* @__PURE__ */ L("span", { children: "Custom settings" }) : u === "disabled" ? /* @__PURE__ */ L("span", { children: "Off · Enable it below" }) : u === "all" ? /* @__PURE__ */ L(O2, {
		name: l,
		environmentId: a.environmentId
	}) : /* @__PURE__ */ L(k2, {
		workspace: n.workspace,
		connection: n.connection,
		clients: e,
		clientsRefreshing: t,
		environmentId: a.environmentId,
		label: lt(a, i),
		projectName: r.name,
		ids: o,
		name: l,
		url: c,
		settings: s.settings,
		projectOverrides: s.environment.capabilities.projectSettingsOverrides === !0,
		current: u
	}, JSON.stringify([a.environmentId, o]));
}
function D2(e) {
	return e === "Signed in" || e === "Checking…" ? null : e === "Signed out" ? "Sign in needed" : e;
}
function O2({ name: e, environmentId: t }) {
	let n = D2(S2(e, t, "all").stateLabel);
	return /* @__PURE__ */ R("span", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ L("span", { children: "On for all projects" }), n && /* @__PURE__ */ L("span", {
			className: "text-warning-foreground",
			children: n
		})]
	});
}
function k2({ clients: e, clientsRefreshing: t, projectName: n, ids: r, onBusyChange: i, ...a }) {
	let { connection: o, current: s, environmentId: c } = a, [l, u] = _(), [f, p] = _(!1), m = g(null);
	d(() => () => m.current?.abort(), []);
	let { resolve: h, assign: v, signIn: b, stateLabel: x, checking: S } = C2({
		...a,
		before: l?.before ?? s
	}), C = o === "full" ? _2 : o.name, w = r.every((e) => s.includes(e)), T = !w && r.some((e) => s.includes(e)), E = (e) => ({
		before: s,
		selection: m2(s, r, new Set(s), e),
		confirmed: !1,
		saved: !1
	}), D = Re(async (e) => {
		let t = new AbortController();
		m.current = t, u(e), p(!0), i?.(!0);
		let n, r = e;
		try {
			await v(e, {
				signal: t.signal,
				busy: !1,
				update: (e) => {
					r = e, u(e);
				}
			});
		} catch (e) {
			n = e instanceof Error ? e.message : "Could not save changes. Try again.";
		}
		i?.(!1), t.signal.aborted || (m.current = null, p(!1), u(n ? {
			...r,
			recovering: !1,
			error: n
		} : void 0));
	}), O = Re((t) => {
		let n = E(t);
		return n.selection.length || (n.grantIds = c2(e, c, o === "full" ? null : o.id)), D(n);
	}), A = async (e) => {
		(!e || o !== "full" || await k().dialogs.confirm(`Give agents in ${n} Full access? They can use every app you can use, including apps you add later.`, { initialFocus: "cancel" })) && await O(e);
	}, j = h(E(!w), !1).blocked, M = l ? l.selection.length > 0 && l.selection.length >= l.before.length : !1, N = w && !l && b === "signed-out", ee = w && !l ? D2(x) : null, te = j && !f && !l ? j : null, ne = /* @__PURE__ */ L(y, {
		"aria-label": `Use ${C} in ${n}`,
		checked: f ? !M : w,
		disabled: f || t || !!l?.saved || !!j || S && !b,
		onCheckedChange: (e) => void A(e)
	});
	return /* @__PURE__ */ R("span", {
		className: "flex min-w-0 flex-col items-start gap-1",
		children: [
			/* @__PURE__ */ R("span", {
				className: "flex items-center gap-2",
				children: [te ? /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
					render: /* @__PURE__ */ L("span", { className: "inline-flex" }),
					children: ne
				}), /* @__PURE__ */ L(et, {
					className: "max-w-xs",
					children: te
				})] }) : ne, /* @__PURE__ */ L("span", {
					role: "status",
					children: f ? M ? "Connecting…" : "Turning off…" : T ? "On for some checkouts" : null
				})]
			}),
			ee && /* @__PURE__ */ L("span", {
				className: "text-warning-foreground",
				children: ee
			}),
			N && /* @__PURE__ */ L(P, {
				size: "xs",
				variant: "outline",
				disabled: f || !!h(void 0, !1).blocked,
				onClick: () => void D({
					before: s,
					selection: s,
					confirmed: !1,
					saved: !1
				}),
				children: "Sign in"
			}),
			l?.error && !f && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("span", {
				role: "alert",
				className: "text-destructive wrap-anywhere",
				children: [l.saved && (M ? "Saved, but not signed in. " : "Turned off. "), l.error]
			}), /* @__PURE__ */ R("span", {
				className: "flex gap-1",
				children: [l.saved && /* @__PURE__ */ L(P, {
					size: "xs",
					variant: "outline",
					onClick: () => void D(l),
					children: "Try again"
				}), /* @__PURE__ */ L(P, {
					size: "xs",
					variant: "ghost-muted",
					onClick: () => u(void 0),
					children: "Dismiss"
				})]
			})] })
		]
	});
}
function A2(e) {
	let t = n2(e.workspace.publicId, e.connection === "full" ? null : e.connection.id), { environments: n } = gr(), { groups: r, environment: i } = ot(), a = n.flatMap((r) => {
		if (!e.gatewayOrigin || r.connection.phase !== "connected" || !r.serverConfig) return [];
		let i = o2(r.serverConfig.settings, t, e.gatewayOrigin + "/mcp");
		return !i || i !== "all" && !i.length ? [] : [{
			selection: i,
			env: r,
			environmentId: r.environmentId,
			label: lt(r, n)
		}];
	}), o = a.find(({ env: e }) => e.environmentId === i?.environmentId), { stateLabel: s } = S2(t, o?.env.environmentId, o?.selection), [c, ...l] = f2(a, r, (e) => e === i?.environmentId);
	if (!c) return e.gatewayOrigin ? n.some(({ connection: e, serverConfig: t }) => e.phase === "connecting" || e.phase === "connected" && !t) ? /* @__PURE__ */ L("span", { children: "Checking…" }) : /* @__PURE__ */ L("span", { children: "Not assigned" }) : /* @__PURE__ */ L("span", { children: e.originFailed ? "Couldn’t check" : "Checking…" });
	let u = !(!i || o), d = o ? D2(s) : null;
	return /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ R(tt, {
		render: /* @__PURE__ */ L("span", { className: "flex min-w-0 flex-col gap-1 text-xs text-muted-foreground" }),
		children: [/* @__PURE__ */ R("span", {
			className: ke("flex min-w-0 items-center gap-1", u && "opacity-50"),
			children: [/* @__PURE__ */ R("span", {
				className: "inline-flex min-w-0 items-center gap-1.5 rounded-md border px-1.5 py-0.5",
				children: [c.project ? /* @__PURE__ */ L(Ee, {
					project: c.project,
					className: "size-3.5 shrink-0"
				}) : /* @__PURE__ */ L(ba, {
					"aria-hidden": !0,
					className: "size-3.5 shrink-0"
				}), /* @__PURE__ */ L("span", {
					className: "truncate",
					children: c.name
				})]
			}), l.length > 0 && /* @__PURE__ */ R("span", {
				className: "shrink-0 rounded-md border px-1.5 py-0.5 tabular-nums",
				children: ["+", l.length]
			})]
		}), d && /* @__PURE__ */ L("span", {
			className: "text-warning-foreground",
			children: d
		})]
	}), /* @__PURE__ */ R(et, {
		className: "max-w-xs",
		children: [
			u && /* @__PURE__ */ L("div", { children: "Not assigned on the selected environment" }),
			[c, ...l].slice(0, 10).map((e) => /* @__PURE__ */ R("div", {
				className: "wrap-anywhere",
				children: [
					e.name,
					" · ",
					e.environments.join(", ")
				]
			}, e.key)),
			l.length > 9 && /* @__PURE__ */ R("div", { children: [
				"+",
				l.length - 9,
				" more"
			] })
		]
	})] });
}
var j2 = G((() => {
	J(), b2(), w2();
}));
// src/gateway/app/fideAppServer.ts
function M2(e) {
	let t = new Set(e.apps.filter(Fm).map((e) => e.id));
	for (let n of e.connections) {
		if (!n.policy.apps.some((e) => t.has(e.app) && e.tools.kind === "all")) continue;
		let r = n2(e.workspacePublicId, n.id), i = o2(e.settings, r, e.url);
		if (i === "all" || i?.includes(e.projectId)) return {
			name: r,
			label: n.name,
			assigned: i
		};
	}
	return null;
}
var N2 = G((() => {
	Vm(), b2();
}));
// src/gateway/app/AgentAccess.tsx
function P2(e) {
	let { workspace: t, config: n, projectId: r, environmentId: i } = e, a = e.gatewayOrigin + "/mcp", o = n2(t.publicId, null), s = s2(n.settings, o, a), [c] = _(() => s === "all" || Array.isArray(s) && s.includes(r) ? null : M2({
		workspacePublicId: t.publicId,
		url: a,
		settings: n.settings,
		projectId: r,
		connections: e.connections,
		apps: e.apps
	}));
	return c ? /* @__PURE__ */ L(F2, {
		...c,
		environmentId: i
	}) : /* @__PURE__ */ R("div", {
		className: "flex flex-wrap items-start justify-between gap-3 rounded-lg border p-3 text-sm",
		children: [/* @__PURE__ */ R("div", {
			className: "min-w-0 flex-1 basis-64",
			children: [/* @__PURE__ */ L("p", {
				className: "font-medium",
				children: _2
			}), /* @__PURE__ */ L("p", {
				className: "text-xs text-muted-foreground",
				children: "Agents in this project need it to create and deploy apps. It also lets them use every app you can. You can turn it off once the app is built."
			})]
		}), /* @__PURE__ */ L("div", {
			className: "max-w-64 text-xs text-muted-foreground",
			children: s === null ? "Custom settings. Review it under MCP servers." : s === "disabled" ? "Turned off. Enable it under MCP servers." : s === "all" ? /* @__PURE__ */ L(O2, {
				name: o,
				environmentId: i
			}) : /* @__PURE__ */ L(k2, {
				workspace: t,
				connection: "full",
				clients: e.clients,
				clientsRefreshing: e.clientsRefreshing,
				environmentId: i,
				label: e.environmentLabel,
				projectName: e.projectName,
				ids: [r],
				name: o,
				url: a,
				settings: n.settings,
				projectOverrides: n.environment.capabilities.projectSettingsOverrides === !0,
				current: s,
				onBusyChange: e.onBusyChange
			})
		})]
	});
}
function F2({ name: e, label: t, assigned: n, environmentId: r }) {
	let i = D2(S2(e, r, n).stateLabel);
	return i ? /* @__PURE__ */ R("p", {
		role: "status",
		className: "text-sm text-warning-foreground",
		children: [
			"Agents here create apps through ",
			t,
			", but it isn’t ready: ",
			i,
			". Review it under MCP servers."
		]
	}) : /* @__PURE__ */ R("p", {
		className: "text-sm text-muted-foreground",
		children: [
			"Agents here can create apps through ",
			t,
			"."
		]
	});
}
var I2 = G((() => {
	b2(), j2(), w2(), N2();
}));
// src/gateway/app/newAppPrompt.ts
function L2(e) {
	let t = e.description.trim();
	return [
		`Help me build a new Fide app in my "${e.workspace}" workspace.`,
		t ? `What it should do: ${t}` : "Ask me what the app should do.",
		"Start with the Fide app's \"executor\" skill, then follow its \"app-authoring\" skill. The Fide app's slug is \"executor\". Ask me anything you need, including which accounts the app uses. Then write and deploy it, and help me connect my accounts. Never ask me to paste a key or password into this chat.",
		`If you can't find Fide's tools, stop and tell me. I may need to turn on Full access for this project in Settings → Tools${e.endpoint ? `, or connect you to ${e.endpoint}` : ""}.`
	].join("\n\n");
}
// src/gateway/app/ProjectField.tsx
function R2({ items: e, current: t, disabled: n, onSelect: r }) {
	return /* @__PURE__ */ R("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ L(Oe, {
			htmlFor: "new-app-project",
			children: "Start the thread in"
		}), /* @__PURE__ */ R(ar, {
			items: e,
			value: t,
			itemToStringLabel: (e) => e.name,
			itemToStringValue: (e) => e.id,
			isItemEqualToValue: (e, t) => e.id === t.id,
			onValueChange: (e) => {
				e && r(e.id);
			},
			disabled: n,
			autoHighlight: !0,
			children: [/* @__PURE__ */ L(dr, {
				id: "new-app-project",
				render: /* @__PURE__ */ L(un, { className: "w-full" }),
				children: /* @__PURE__ */ L(z2, { item: t })
			}), /* @__PURE__ */ R(lr, {
				className: "flex w-(--anchor-width) flex-col",
				children: [
					/* @__PURE__ */ L(ur, {
						"aria-label": "Search projects",
						placeholder: "Search projects…"
					}),
					/* @__PURE__ */ L(or, { children: "No matching projects" }),
					/* @__PURE__ */ L(cr, {
						scrollAreaClassName: "max-h-64",
						children: (e) => /* @__PURE__ */ L(sr, {
							value: e,
							children: /* @__PURE__ */ L(z2, { item: e })
						}, e.id)
					})
				]
			})]
		})]
	});
}
function z2({ item: e }) {
	return /* @__PURE__ */ R("span", {
		className: "flex min-w-0 flex-1 items-center gap-2",
		children: [
			/* @__PURE__ */ L(Ee, {
				project: e.project,
				className: "size-4 shrink-0"
			}),
			/* @__PURE__ */ L("span", {
				className: "truncate",
				children: e.project.title
			}),
			/* @__PURE__ */ L("span", {
				className: "ms-auto max-w-1/2 shrink-0 truncate text-xs text-muted-foreground",
				children: e.label
			})
		]
	});
}
var B2 = G((() => {}));
// src/gateway/app/tools/code.tsx
function V2({ code: e, label: t, text: n }) {
	return /* @__PURE__ */ R(P, {
		type: "button",
		variant: "ghost",
		size: "xs",
		"aria-label": t,
		title: t,
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(e), U.add({
					type: "success",
					title: "Copied to clipboard"
				});
			} catch {
				U.add({
					type: "error",
					title: "Could not copy to clipboard"
				});
			}
		},
		children: [/* @__PURE__ */ L(da, {}), n]
	});
}
function H2({ code: e, copyLabel: t }) {
	return /* @__PURE__ */ R("div", {
		className: "min-w-0",
		children: [t && /* @__PURE__ */ L("div", {
			className: "flex justify-end",
			children: /* @__PURE__ */ L(V2, {
				label: t,
				code: e
			})
		}), /* @__PURE__ */ L($0, { text: e })]
	});
}
var U2 = G((() => {
	J(), nv();
}));
// src/gateway/app/CreateAppDialog.tsx
function W2({ initialDescription: e = "", ...t }) {
	let [n, r] = _(!1), [i, a] = _(e);
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			e || t.close();
		},
		children: /* @__PURE__ */ L(we, {
			className: "max-w-2xl",
			children: n ? /* @__PURE__ */ L(J2, {
				...t,
				back: () => r(!1)
			}) : /* @__PURE__ */ L(q2, {
				...t,
				description: i,
				setDescription: a,
				pasteSource: () => r(!0)
			})
		})
	});
}
function G2() {
	let { scope: e } = ot(), { environments: t } = gr(), { defaultProjectRef: n } = vr(), r = Be().flatMap((e) => {
		let n = t.find((t) => t.environmentId === e.environmentId);
		if (e.archivedAt != null || n?.connection.phase !== "connected") return [];
		let r = lt(n, t);
		return [{
			id: JSON.stringify([e.environmentId, e.id]),
			name: `${e.title} · ${r}`,
			project: e,
			label: r,
			config: n.serverConfig
		}];
	}), i = e.kind === "project" || e.kind === "checkout" ? e.members : [];
	return {
		items: r,
		initial: r.find(({ project: e }) => i.some((t) => t.environmentId === e.environmentId && t.id === e.id)) ?? r.find(({ project: e }) => e.environmentId === n?.environmentId && e.id === n.projectId) ?? r[0]
	};
}
function K2(e, t, n, r) {
	let i = t?.config?.settings, a = t?.project.id, o = n2(e.publicId, null), s = i && n ? s2(i, o, n) : null, c = s === "all" || Array.isArray(s) && s.includes(a), l = i && n && a && r && !c ? M2({
		workspacePublicId: e.publicId,
		url: n,
		settings: i,
		projectId: a,
		connections: r.connections,
		apps: r.resources.apps.map((e) => e.app)
	}) : null, { signIn: u, gatewayEnabled: d } = S2(l?.name ?? o, t?.project.environmentId, l?.assigned ?? (c && s ? s : void 0));
	return !i || !n || !r ? !1 : !c && !l ? s !== null : !d || u === "signed-out";
}
function q2({ workspace: e, close: t, description: n, setDescription: r, pasteSource: i }) {
	let { items: a, initial: o } = G2(), { handleNewThread: s } = vr(), [c, l] = _(null), [u, d] = _(!1), f = a.find((e) => e.id === c) ?? o, p = X_(e.publicId, J_().gatewayConnectedClientsAtom(e.publicId)), m = p.data ? p.data.gatewayOrigin + "/mcp" : null, h = L2({
		description: n,
		workspace: e.name,
		endpoint: m
	}), g = X_(e.publicId, J_().gatewayConnectionsAtom(e.publicId)), [v, y] = _(!1), b = K2(e, f, m, g.data), x = async () => {
		if (!f) return;
		d(!0);
		let e = zt(f.project.environmentId, f.project.id), n = await s(e, { prompt: h }).catch(() => null);
		d(!1), n ? (_r.getState().getComposerDraft(n.draftId)?.prompt !== h && U.add({
			type: "warning",
			title: "This project already has an unsent draft",
			description: "Send or clear it, then create the app again."
		}), t()) : U.add({
			type: "error",
			title: "Couldn’t open a new thread"
		});
	};
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "Create app" }), /* @__PURE__ */ R(be, { children: [
			"Describe what it should do. Your agent writes the app, deploys it to ",
			e.name,
			" and helps you connect the accounts it needs."
		] })] }),
		/* @__PURE__ */ R(Ce, { children: [
			/* @__PURE__ */ R("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ L(Oe, {
					htmlFor: "new-app-description",
					children: "What should it do?"
				}), /* @__PURE__ */ L(Gn, {
					id: "new-app-description",
					rows: 4,
					placeholder: "Every Monday, summarize my open Linear issues and post them to #eng in Slack.",
					value: n,
					onChange: (e) => r(e.target.value)
				})]
			}),
			f ? /* @__PURE__ */ L(R2, {
				items: a,
				current: f,
				disabled: u || v,
				onSelect: l
			}) : /* @__PURE__ */ L("p", {
				className: "text-sm text-muted-foreground",
				children: "No connected project. Copy the prompt to use it with another agent."
			}),
			f && (p.data && g.data && f.config ? /* @__PURE__ */ L(P2, {
				workspace: e,
				gatewayOrigin: p.data.gatewayOrigin,
				clients: p.data.clients,
				clientsRefreshing: p.refreshing,
				connections: g.data.connections,
				apps: g.data.resources.apps.map((e) => e.app),
				environmentId: f.project.environmentId,
				environmentLabel: f.label,
				config: f.config,
				projectId: f.project.id,
				projectName: f.project.title,
				onBusyChange: y
			}, f.id) : /* @__PURE__ */ L("p", {
				role: "status",
				className: "text-sm text-muted-foreground",
				children: p.error || g.error ? "Couldn’t check whether agents in this project can create apps." : "Checking whether agents in this project can create apps…"
			}))
		] }),
		/* @__PURE__ */ R(xe, { children: [
			/* @__PURE__ */ L(P, {
				size: "sm",
				variant: "ghost",
				className: "sm:me-auto",
				disabled: v,
				onClick: i,
				children: "Paste source instead"
			}),
			/* @__PURE__ */ L(V2, {
				code: h,
				label: "Copy prompt",
				text: "Copy prompt"
			}),
			/* @__PURE__ */ L(P, {
				size: "sm",
				disabled: !f || u || v || b,
				onClick: () => void x(),
				children: u ? "Opening…" : "Open in new thread"
			})
		] })
	] });
}
function J2({ workspace: e, close: t, refresh: n, back: r }) {
	let [i, a] = _(""), [o, s] = _(""), [c, l] = _(!1), [u, d] = _(null), f = async () => {
		l(!0), d(null);
		let r = await Z.frameworkRelease(e.publicId), a = r.ok ? await Z.createApp(e.publicId, i.trim(), [{
			path: "index.ts",
			content: o
		}, {
			path: "package.json",
			content: JSON.stringify({ dependencies: { apps: r.data.version } }, null, 2)
		}]) : r;
		l(!1), a.ok ? (U.add({
			type: "success",
			title: `Created ${a.data.name}. Open Source to deploy it.`
		}), t(), n()) : d(Qh(a.error));
	};
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "Create app from source" }), /* @__PURE__ */ L(be, { children: "Paste your index.ts source. Fide adds a package.json with the current apps version. You can add files before deploying." })] }),
		/* @__PURE__ */ L(Ce, { children: /* @__PURE__ */ R("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ L(B, {
					"aria-label": "App name",
					placeholder: "App name",
					maxLength: 120,
					value: i,
					onChange: (e) => a(e.target.value)
				}),
				/* @__PURE__ */ L(Gn, {
					"aria-label": "index.ts",
					rows: 12,
					spellCheck: !1,
					value: o,
					onChange: (e) => s(e.target.value)
				}),
				u && /* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: u
				})
			]
		}) }),
		/* @__PURE__ */ R(xe, { children: [/* @__PURE__ */ L(P, {
			size: "sm",
			variant: "ghost",
			className: "sm:me-auto",
			disabled: c,
			onClick: r,
			children: "Create with an agent instead"
		}), /* @__PURE__ */ L(P, {
			size: "sm",
			disabled: c || !i.trim() || !o.trim(),
			onClick: () => void f(),
			children: c ? "Creating…" : "Create app"
		})] })
	] });
}
var Y2 = G((() => {
	Ag(), B_(), r1(), b2(), w2(), I2(), N2(), B2(), U2();
})), X2 = /* @__PURE__ */ ei({ ImportMcpDialog: () => Z2 });
function Z2({ workspace: e, initial: t, onClose: n, onImported: r }) {
	let [i, a] = _(t?.name ?? ""), [o, s] = _(t?.url ?? ""), [c, l] = _(!1), [u, d] = _(null), [f, p] = _(!1), [m, h] = _(null), g = () => {
		d(null), p(!1);
	}, v = async (t) => {
		if (t.preventDefault(), c) return;
		g();
		let a = Dg({
			name: i,
			url: o
		});
		if (!a.ok) {
			d(a.message);
			return;
		}
		l(!0);
		let s = await Z.importMcpApp(e.publicId, {
			name: a.name,
			url: a.url
		});
		l(!1), s.ok ? (U.add({
			type: "success",
			title: `Added ${s.data.name}`
		}), n(), r(s.data)) : (p(s.error.kind === "api_error" && s.error.code === "agent_setup_required"), d(Qh(s.error)));
	};
	return m === null ? /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			!e && !c && n();
		},
		children: /* @__PURE__ */ R(we, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "Create from an MCP server" }), /* @__PURE__ */ L(be, { children: "Turn a remote MCP server into an app by its URL. Servers that use OAuth or no sign-in can be added directly." })] }),
				/* @__PURE__ */ R(Ce, { children: [
					f ? /* @__PURE__ */ R("div", {
						role: "alert",
						className: "space-y-2 rounded-lg border p-3 text-sm",
						children: [/* @__PURE__ */ L("p", { children: "This server can’t be added directly. It may need an API key or other setup. Your agent can build the app and help you connect it." }), /* @__PURE__ */ L(P, {
							size: "sm",
							onClick: () => h(`Connect the MCP server at ${o.trim()}. Name the app "${i.trim()}".`),
							children: "Create with an agent"
						})]
					}) : u ? /* @__PURE__ */ L("p", {
						role: "alert",
						className: "text-xs text-destructive",
						children: u
					}) : null,
					/* @__PURE__ */ R("form", {
						id: "gateway-import-mcp-form",
						className: "space-y-3",
						onSubmit: (e) => void v(e),
						children: [/* @__PURE__ */ R("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ L(Oe, {
								htmlFor: "gateway-mcp-name",
								children: "App name"
							}), /* @__PURE__ */ L(B, {
								id: "gateway-mcp-name",
								size: "sm",
								required: !0,
								placeholder: "Linear MCP",
								value: i,
								onChange: (e) => {
									a(e.target.value), g();
								}
							})]
						}), /* @__PURE__ */ R("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ L(Oe, {
								htmlFor: "gateway-mcp-url",
								children: "Server URL"
							}), /* @__PURE__ */ L(B, {
								id: "gateway-mcp-url",
								size: "sm",
								type: "url",
								required: !0,
								placeholder: "https://mcp.example.com/mcp",
								value: o,
								onChange: (e) => {
									s(e.target.value), g();
								}
							})]
						})]
					}),
					!f && /* @__PURE__ */ R("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"OpenAPI spec, API key or another service?",
							" ",
							/* @__PURE__ */ L("button", {
								type: "button",
								disabled: c,
								className: "cursor-pointer text-foreground underline underline-offset-4",
								onClick: () => h(""),
								children: "Start from scratch"
							})
						]
					})
				] }),
				/* @__PURE__ */ R(xe, { children: [/* @__PURE__ */ L(ye, {
					render: /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						disabled: c
					}),
					children: "Cancel"
				}), /* @__PURE__ */ R(P, {
					size: "sm",
					type: "submit",
					form: "gateway-import-mcp-form",
					disabled: c || i.trim().length === 0 || o.trim().length === 0,
					children: [/* @__PURE__ */ L(Ca, {
						className: "size-3.5",
						"aria-hidden": !0
					}), c ? "Adding…" : "Add app"]
				})] })
			]
		})
	}) : /* @__PURE__ */ L(W2, {
		workspace: e,
		initialDescription: m,
		close: n,
		refresh: () => Y_(e.publicId)
	});
}
var Q2 = G((() => {
	J(), Y2(), Ag(), B_(), r1();
}));
// src/gateway/app/tools/browser-approval.tsx
function $2({ workspace: e, app: t, request: n, appName: r, onAnswer: i }) {
	let [a, o] = _(!1), [s, c] = _(), [l, u] = _(() => t4(n)), [d, f] = _(""), p = n.elicitation.requestedSchema, m = n.elicitation._meta?.persist, h = Array.isArray(m) ? m.filter((e) => typeof e == "string") : [], g = async (r) => {
		c(void 0);
		let a = /* @__PURE__ */ new Map();
		if (r === "accept") for (let [e, t] of Object.entries(p.properties)) {
			let n = l[e];
			n === void 0 ? p.required?.includes(e) && (t.type === "string" && !("enum" in t) && !("oneOf" in t) ? a.set(e, "") : t.type === "array" && a.set(e, [])) : t.type === "array" ? typeof n != "string" && a.set(e, n) : typeof n == "string" && (t.type === "boolean" ? n !== "" && a.set(e, n === "true") : t.type === "number" || t.type === "integer" ? n !== "" && Number.isFinite(Number(n)) && a.set(e, Number(n)) : a.set(e, n));
		}
		let s = r === "accept" ? {
			action: r,
			content: Object.fromEntries(a),
			...d === "" ? {} : { _meta: { persist: d } }
		} : { action: r };
		o(!0);
		let u = await Z.answerToolApproval(e, t, n.requestId, s);
		o(!1), u.ok ? i(u.data) : c(Qh(u.error) + " Check whether the tool ran before trying again.");
	}, v = n.status === "approval-required" ? n.invocation.tool : n.tool.tool;
	return /* @__PURE__ */ R("form", {
		onSubmit: (e) => {
			e.preventDefault(), g("accept");
		},
		className: "space-y-6",
		children: [
			/* @__PURE__ */ R("header", { children: [/* @__PURE__ */ L("p", {
				className: "mb-2 text-sm text-muted-foreground",
				children: r === void 0 ? v : `${r} · ${v}`
			}), /* @__PURE__ */ L("h1", {
				className: "text-xl font-semibold tracking-tight leading-snug",
				children: n.status === "approval-required" ? "Review tool request" : "Input requested"
			})] }),
			/* @__PURE__ */ L("pre", {
				className: "max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-4 font-sans text-sm",
				children: n.status === "approval-required" ? `Approve ${v}?\n\nArguments:\n${JSON.stringify(n.invocation.input, null, 2)}` : n.elicitation.message
			}),
			Object.entries(p.properties).map(([e, t]) => /* @__PURE__ */ R("label", {
				className: "block space-y-2 text-sm font-medium",
				children: [
					/* @__PURE__ */ R("span", { children: [t.title ?? e, p.required?.includes(e) ? " *" : ""] }),
					/* @__PURE__ */ L(e4, {
						name: e,
						field: t,
						value: l[e],
						required: p.required?.includes(e) === !0,
						disabled: a,
						change: (t) => u({
							...l,
							[e]: t
						})
					}),
					t.description && /* @__PURE__ */ L("span", {
						className: "block text-xs font-normal text-muted-foreground",
						children: t.description
					})
				]
			}, e)),
			n.elicitation._meta !== void 0 && Object.keys(n.elicitation._meta).length > 0 && /* @__PURE__ */ R("details", {
				className: "text-sm",
				open: !0,
				children: [/* @__PURE__ */ L("summary", {
					className: "cursor-pointer font-medium",
					children: "Approval terms and details"
				}), /* @__PURE__ */ L("div", {
					className: "mt-2 max-h-64 overflow-auto rounded-lg [&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere",
					children: /* @__PURE__ */ L(H2, { code: JSON.stringify(n.elicitation._meta, null, 2) })
				})]
			}),
			h.length > 0 && /* @__PURE__ */ R("label", {
				className: "block space-y-2 text-sm font-medium",
				children: [/* @__PURE__ */ L("span", { children: "Remember this approval" }), /* @__PURE__ */ R("select", {
					className: "h-10 w-full rounded-md border bg-background px-3 font-normal",
					value: d,
					disabled: a,
					onChange: (e) => f(e.target.value),
					children: [/* @__PURE__ */ L("option", {
						value: "",
						children: "Just this once"
					}), h.map((e) => /* @__PURE__ */ L("option", {
						value: e,
						children: e === "session" ? "For this session" : e === "always" ? "Always" : e
					}, e))]
				})]
			}),
			s && /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: s
			}),
			/* @__PURE__ */ R("div", {
				className: "flex flex-wrap gap-2 border-t pt-5",
				children: [
					/* @__PURE__ */ L(P, {
						type: "submit",
						disabled: a,
						children: n.status === "approval-required" ? "Approve" : "Submit"
					}),
					/* @__PURE__ */ L(P, {
						type: "button",
						variant: "outline",
						disabled: a,
						onClick: () => void g("decline"),
						children: "Decline"
					}),
					/* @__PURE__ */ L(P, {
						type: "button",
						variant: "ghost",
						disabled: a,
						onClick: () => void g("cancel"),
						children: "Cancel"
					})
				]
			}),
			/* @__PURE__ */ R("p", {
				className: "text-xs text-muted-foreground",
				children: [
					"Expires at ",
					new Date(n.expiresAt).toLocaleString(),
					"."
				]
			})
		]
	});
}
function e4({ name: e, field: t, value: n, required: r, disabled: i, change: a }) {
	let o = "min-h-10 w-full rounded-md border bg-background px-3 py-2 font-normal";
	return jn.value(t).pipe(jn.when({ type: "array" }, (t) => {
		let s = "enum" in t.items ? t.items.enum.map((e) => ({
			value: e,
			label: e
		})) : t.items.anyOf.map((e) => ({
			value: e.const,
			label: e.title
		}));
		return /* @__PURE__ */ L("select", {
			"aria-label": t.title ?? e,
			className: o,
			multiple: !0,
			value: n === void 0 || typeof n == "string" ? [] : [...n],
			disabled: i,
			required: r && (t.minItems ?? 0) > 0,
			onChange: (e) => a(Array.from(e.target.selectedOptions, (e) => e.value)),
			children: s.map(({ value: e, label: t }) => /* @__PURE__ */ L("option", {
				value: e,
				children: t
			}, e))
		});
	}), jn.when({ type: "boolean" }, () => /* @__PURE__ */ R("select", {
		"aria-label": t.title ?? e,
		className: o,
		value: typeof n == "string" ? n : "",
		disabled: i,
		required: r,
		onChange: (e) => a(e.target.value === "" ? void 0 : e.target.value),
		children: [
			/* @__PURE__ */ L("option", {
				value: "",
				children: "Choose a value"
			}),
			/* @__PURE__ */ L("option", {
				value: "true",
				children: "Yes"
			}),
			/* @__PURE__ */ L("option", {
				value: "false",
				children: "No"
			})
		]
	})), jn.whenOr({ type: "number" }, { type: "integer" }, (t) => /* @__PURE__ */ L(B, {
		"aria-label": t.title ?? e,
		type: "number",
		value: typeof n == "string" ? n : "",
		min: t.minimum,
		max: t.maximum,
		step: t.type === "integer" ? 1 : "any",
		required: r,
		disabled: i,
		onChange: (e) => a(e.target.value === "" ? void 0 : e.target.value)
	})), jn.when({ type: "string" }, (t) => {
		let s = "enum" in t ? t.enum.map((e, n) => ({
			value: e,
			label: "enumNames" in t ? t.enumNames?.[n] ?? e : e
		})) : "oneOf" in t ? t.oneOf.map((e) => ({
			value: e.const,
			label: e.title
		})) : void 0;
		if (s !== void 0) return /* @__PURE__ */ R("select", {
			"aria-label": t.title ?? e,
			className: o,
			value: n === void 0 ? "" : String(s.findIndex((e) => e.value === n)),
			disabled: i,
			required: r,
			onChange: (e) => a(e.target.value === "" ? void 0 : s[Number(e.target.value)]?.value),
			children: [/* @__PURE__ */ L("option", {
				value: "",
				children: "Choose a value"
			}), s.map(({ label: e, value: t }, n) => /* @__PURE__ */ L("option", {
				value: String(n),
				children: e
			}, t))]
		});
		let c = "format" in t ? t.format : void 0;
		return /* @__PURE__ */ L(B, {
			"aria-label": t.title ?? e,
			type: c === "email" ? "email" : c === "uri" ? "url" : c === "date" ? "date" : "text",
			value: typeof n == "string" ? n : "",
			minLength: "minLength" in t ? t.minLength : void 0,
			maxLength: "maxLength" in t ? t.maxLength : void 0,
			required: r && (c !== void 0 || "minLength" in t && (t.minLength ?? 0) > 0),
			disabled: i,
			onChange: (e) => a(e.target.value === "" ? void 0 : e.target.value)
		});
	}), jn.exhaustive);
}
var t4, n4 = G((() => {
	U2(), B_(), Ag(), t4 = (e) => Object.fromEntries(Object.entries(e.elicitation.requestedSchema.properties).map(([e, t]) => [e, t.default === void 0 ? void 0 : t.type === "array" ? t.default : String(t.default)]));
})), Q, r4, i4, a4 = G((() => {
	Q = (e) => typeof e == "object" && !!e && !Array.isArray(e), r4 = (e) => typeof e == "string" && e !== "" ? e : void 0, i4 = (e) => typeof e == "string" ? e : JSON.stringify(e) ?? String(e);
}));
// src/gateway/app/tools/tool-schema.tsx
function o4(e) {
	let t = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_\-.]+/).filter((e) => e !== "").map((e, t) => _4.has(e.toLowerCase()) ? e.toUpperCase() : t > 0 && /^[A-Z][a-z]/.test(e) ? e.toLowerCase() : e).join(" ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function s4(e) {
	if (Array.isArray(e.enum)) return "Choice";
	if ("const" in e) return "Fixed value";
	let t = r4(e.$ref);
	if (t !== void 0) return o4(t.split("/").at(-1) ?? t);
	let n = [...h4(e.anyOf), ...h4(e.oneOf)].filter((e) => e.type !== "null");
	if (n.length > 0) return [...new Set(n.map(s4))].join(" or ");
	if (Array.isArray(e.type)) {
		let t = e.type.filter((e) => typeof e == "string");
		return [...new Set(t.filter((e) => e !== "null").map((t) => b4(t, e)))].join(" or ").replace(/^$/, "Nothing");
	}
	return typeof e.type == "string" ? b4(e.type, e) : Q(e.properties) ? "Group" : "Any value";
}
function c4(e) {
	let t = [...h4(e.anyOf), ...h4(e.oneOf)].filter((e) => e.type !== "null"), n = [...h4(e.allOf), ...t.length === 1 ? t : []];
	if (n.length === 0) return e;
	let r = {};
	for (let e of n.reverse()) Object.assign(r, c4(e));
	return Object.assign(r, e);
}
function l4(e) {
	let t = c4(e), n = [], r = g4(t.minLength), i = g4(t.maxLength);
	r !== void 0 && i !== void 0 ? n.push(`${r}–${i} characters`) : i === void 0 ? r !== void 0 && r > 1 && n.push(`At least ${r} characters`) : n.push(`Up to ${i} characters`);
	let a = g4(t.minimum), o = g4(t.maximum);
	a !== void 0 && o !== void 0 ? n.push(`Between ${a} and ${o}`) : a === void 0 ? o !== void 0 && n.push(`At most ${o}`) : n.push(`At least ${a}`);
	let s = g4(t.minItems), c = g4(t.maxItems);
	return c !== void 0 && n.push(`Up to ${c} items`), s !== void 0 && s > 0 && n.push(`At least ${s} items`), "default" in t && n.push(`Defaults to ${i4(t.default)}`), "const" in t && n.push(`Always ${i4(t.const)}`), n;
}
function u4(e) {
	let t = c4(e), n = !Q(t.properties) && Q(t.items) ? c4(t.items) : t;
	if (!Q(n.properties)) return [];
	let r = new Set(Array.isArray(n.required) ? n.required.filter((e) => typeof e == "string") : []);
	return Object.entries(n.properties).flatMap(([e, t]) => Q(t) ? [{
		name: e,
		required: r.has(e),
		schema: t
	}] : []);
}
function d4({ field: e, depth: t }) {
	let n = c4(e.schema), r = u4(e.schema), [i, a] = _(t < 2), o = r4(n.description), s = Array.isArray(n.enum) ? n.enum : [], c = o4(e.name), l = l4(e.schema).filter((e) => !e.startsWith("Always "));
	return "const" in n ? /* @__PURE__ */ L("li", {
		className: "py-3 first:pt-0 last:pb-0",
		children: /* @__PURE__ */ R("div", {
			className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
			children: [
				/* @__PURE__ */ L("span", {
					className: "text-sm font-medium text-foreground",
					children: c
				}),
				/* @__PURE__ */ L("code", {
					className: "min-w-0 truncate font-mono text-2xs text-muted-foreground",
					children: i4(n.const)
				}),
				/* @__PURE__ */ L("span", {
					className: "ml-auto shrink-0 px-1.5 py-0.5 text-2xs text-muted-foreground",
					children: "Set automatically"
				})
			]
		})
	}) : /* @__PURE__ */ R("li", {
		className: "py-3 first:pt-0 last:pb-0",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
				children: [
					/* @__PURE__ */ L("span", {
						className: "text-sm font-medium text-foreground",
						children: c
					}),
					c.toLowerCase().replaceAll(" ", "") !== e.name.toLowerCase() && /* @__PURE__ */ L("code", {
						className: "font-mono text-2xs text-muted-foreground",
						children: e.name
					}),
					/* @__PURE__ */ R("span", {
						className: "ml-auto flex shrink-0 items-center gap-1.5",
						children: [/* @__PURE__ */ L("span", {
							className: "rounded-md bg-muted px-1.5 py-0.5 text-2xs text-muted-foreground",
							children: s4(e.schema)
						}), e.required ? /* @__PURE__ */ L("span", {
							className: "rounded-md bg-warning/10 px-1.5 py-0.5 text-2xs font-medium text-warning",
							children: "Required"
						}) : /* @__PURE__ */ L("span", {
							className: "px-1.5 py-0.5 text-2xs text-muted-foreground",
							children: "Optional"
						})]
					})
				]
			}),
			o !== void 0 && /* @__PURE__ */ L("p", {
				className: "mt-1 text-sm leading-normal text-muted-foreground wrap-anywhere",
				children: o
			}),
			s.length > 0 && /* @__PURE__ */ R("div", {
				className: "mt-2 flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ L("span", {
					className: "text-2xs text-muted-foreground",
					children: s.length === 1 ? "Value:" : "One of:"
				}), s.map((e) => /* @__PURE__ */ L("code", {
					className: "rounded-md border bg-background px-1.5 py-0.5 font-mono text-2xs",
					children: i4(e)
				}, i4(e)))]
			}),
			l.length > 0 && /* @__PURE__ */ L("p", {
				className: "mt-1.5 text-2xs text-muted-foreground",
				children: l.join(" · ")
			}),
			r.length > 0 && /* @__PURE__ */ R("div", {
				className: "mt-2",
				children: [/* @__PURE__ */ R("button", {
					type: "button",
					"aria-expanded": i,
					onClick: () => a((e) => !e),
					className: "inline-flex items-center gap-1 rounded-sm text-2xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-ring",
					children: [
						/* @__PURE__ */ L(qi, {
							size: 12,
							className: ke("transition-transform", i && "rotate-90"),
							"aria-hidden": !0
						}),
						i ? "Hide" : "Show",
						" ",
						r.length,
						" ",
						r.length === 1 ? "field" : "fields",
						Q(n.items) ? " in each item" : ""
					]
				}), i && /* @__PURE__ */ L(f4, {
					fields: r,
					depth: t + 1,
					className: "mt-2 ml-1.5 border-l pl-4"
				})]
			})
		]
	});
}
function f4({ fields: e, depth: t, className: n }) {
	return /* @__PURE__ */ L("ul", {
		className: ke("divide-y", n),
		children: e.map((e) => /* @__PURE__ */ L(d4, {
			field: e,
			depth: t
		}, e.name))
	});
}
function p4({ title: e, subtitle: t, schema: n, empty: r, copyLabel: i }) {
	let a = Q(n) ? n : {}, o = x4(u4(a)), s = o.length === 0 ? [...h4(a.anyOf), ...h4(a.oneOf)].map((e) => x4(u4(e))).filter((e) => e.length > 0) : [], c = o.length === 0 && Object.keys(a).length > 0 ? s4(a) : "";
	return /* @__PURE__ */ L("section", {
		"aria-label": e,
		className: "mt-8",
		children: /* @__PURE__ */ R(yr.Root, {
			defaultValue: "fields",
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ R("div", {
					className: "flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ R("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ L("h3", {
							className: "text-sm font-semibold",
							children: e
						}), /* @__PURE__ */ L("p", {
							className: "text-xs text-muted-foreground",
							children: t
						})]
					}), /* @__PURE__ */ R(yr.List, {
						className: "flex h-7 shrink-0 rounded-md bg-muted p-0.5",
						children: [/* @__PURE__ */ L(yr.Tab, {
							value: "fields",
							className: "cursor-pointer rounded px-2.5 text-xs data-active:bg-background data-active:shadow-sm",
							children: "Fields"
						}), /* @__PURE__ */ L(yr.Tab, {
							value: "json",
							className: "cursor-pointer rounded px-2.5 text-xs data-active:bg-background data-active:shadow-sm",
							children: "JSON"
						})]
					})]
				}),
				/* @__PURE__ */ L(yr.Panel, {
					value: "fields",
					children: /* @__PURE__ */ L("div", {
						className: "rounded-lg border bg-card px-4 py-3.5",
						children: o.length > 0 ? /* @__PURE__ */ L(f4, {
							fields: o,
							depth: 0
						}) : s.length > 0 ? /* @__PURE__ */ L("ol", {
							className: "divide-y",
							children: s.map((e, t) => /* @__PURE__ */ R("li", {
								className: "py-3.5 first:pt-0 last:pb-0",
								children: [/* @__PURE__ */ R("p", {
									className: "mb-2.5 text-2xs font-medium text-muted-foreground uppercase",
									children: [
										"Option ",
										t + 1,
										" of ",
										s.length
									]
								}), /* @__PURE__ */ L(f4, {
									fields: e,
									depth: 0
								})]
							}, t))
						}) : c.includes(" or ") ? /* @__PURE__ */ L("p", {
							className: "text-sm text-muted-foreground",
							children: "This can take one of several shapes. Open JSON to see them."
						}) : c !== "" && c !== "Any value" && c !== "Key and value pairs" ? /* @__PURE__ */ R("p", {
							className: "text-sm text-muted-foreground",
							children: [c, r4(a.description) !== void 0 && `. ${r4(a.description)}`]
						}) : /* @__PURE__ */ L("p", {
							className: "text-sm text-muted-foreground",
							children: r
						})
					})
				}),
				/* @__PURE__ */ L(yr.Panel, {
					value: "json",
					children: /* @__PURE__ */ L(H2, {
						code: JSON.stringify(n, null, 2),
						copyLabel: i
					})
				})
			]
		})
	});
}
function m4({ tool: e }) {
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(p4, {
		title: "Inputs",
		subtitle: "What to provide when using this tool",
		schema: e.inputSchema,
		empty: "This tool doesn't need any inputs.",
		copyLabel: "Copy input schema"
	}), e.outputSchema !== void 0 && /* @__PURE__ */ L(p4, {
		title: "Returns",
		subtitle: "What the tool sends back",
		schema: e.outputSchema,
		empty: "The tool doesn't describe what it returns.",
		copyLabel: "Copy output schema"
	})] });
}
var h4, g4, _4, v4, y4, b4, x4, S4 = G((() => {
	J(), U2(), a4(), h4 = (e) => Array.isArray(e) ? e.filter(Q) : [], g4 = (e) => typeof e == "number" ? e : void 0, _4 = /* @__PURE__ */ new Set([
		"id",
		"ids",
		"url",
		"uri",
		"api",
		"json",
		"http",
		"html",
		"sql",
		"mcp"
	]), v4 = {
		"date-time": "Date and time",
		date: "Date",
		time: "Time",
		email: "Email address",
		uri: "Link",
		url: "Link",
		uuid: "ID",
		binary: "File"
	}, y4 = {
		Text: "text values",
		Number: "numbers",
		"Whole number": "whole numbers",
		"Yes or no": "yes or no values",
		Group: "groups",
		Choice: "choices",
		"Any value": "values"
	}, b4 = (e, t) => {
		switch (e) {
			case "string": return v4[r4(t.format) ?? ""] ?? "Text";
			case "integer": return "Whole number";
			case "number": return "Number";
			case "boolean": return "Yes or no";
			case "null": return "Nothing";
			case "array": {
				let e = Q(t.items) ? s4(t.items) : "Any value";
				return `List of ${y4[e] ?? e.toLowerCase()}`;
			}
			case "object": return Q(t.properties) ? "Group" : "Key and value pairs";
			default: return "Any value";
		}
	}, x4 = (e) => [...e].sort((e, t) => Number("const" in c4(e.schema)) - Number("const" in c4(t.schema)) || Number(t.required) - Number(e.required));
}));
// src/gateway/app/tools/tool-input-form.tsx
function C4(e, t, n = 0) {
	if (n > R4) return e;
	let r = typeof e.$ref == "string" ? e.$ref.match(z4)?.[1] : void 0;
	if (r !== void 0) {
		let i = (Q(t.$defs) ? t.$defs : Q(t.definitions) ? t.definitions : {})[r];
		if (!Q(i)) return e;
		let { $ref: a, ...o } = e;
		return C4({
			...i,
			...o
		}, t, n + 1);
	}
	if (Q(e.properties)) return e;
	let i = Array.isArray(e.anyOf) ? e.anyOf : e.oneOf;
	if (!Array.isArray(i)) return e;
	let a = i.filter(Q).filter((e) => e.type !== "null"), [o] = a;
	if (a.length !== 1 || o === void 0) return e;
	let { anyOf: s, oneOf: c, ...l } = e;
	return C4({
		...o,
		...l
	}, t, n + 1);
}
function w4(e) {
	if (!Q(e)) return !1;
	let t = C4(e, e);
	return V4(t, 0) || B4(t) !== "object" ? !1 : H4(t).length > 0 || t.additionalProperties === !1;
}
function T4(e, t) {
	let n = C4(e, t);
	if (F4(n.default)) return n.default;
	if (F4(n.const)) return n.const;
	if (Array.isArray(n.enum) && F4(n.enum[0])) return n.enum[0];
	switch (B4(n)) {
		case "string": return "";
		case "number":
		case "integer": return 0;
		case "boolean": return !1;
		case "object": return {};
		case "array": return [];
		default: return null;
	}
}
function E4(e, t) {
	if (!Q(e)) return [];
	let n = (t, i, a, o) => {
		if (K4(t, o)) return r(t, i, a, o + 1);
		if (!q4(t, o) || !Array.isArray(i) || !Q(t.items)) return [];
		let s = C4(t.items, e);
		return i.flatMap((e, t) => n(s, e, `${a}/${t}`, o + 1));
	}, r = (t, r, i, a) => {
		let o = U4(t), s = I4(r) ? r : {};
		return H4(t).flatMap((t) => {
			let r = W4(i, t.name), c = s[t.name];
			return o.has(t.name) && G4(c) ? [r] : c === void 0 ? [] : n(C4(t.schema, e), c, r, a);
		});
	};
	return r(C4(e, e), t, "", 0);
}
function D4({ schema: e, value: t, onChange: n, missing: r, disabled: i, onInvalidChange: a }) {
	let o = f(), s = Q(e) ? e : {}, c = C4(s, s);
	return H4(c).length === 0 ? /* @__PURE__ */ L("p", {
		className: "rounded-lg border bg-card px-4 py-3.5 text-sm text-muted-foreground",
		children: "This tool doesn't need any inputs."
	}) : /* @__PURE__ */ L("div", {
		className: "rounded-lg border bg-card px-4 py-4",
		children: /* @__PURE__ */ L(O4, {
			schema: c,
			value: I4(t) ? t : {},
			onChange: n,
			path: "",
			depth: 0,
			context: {
				root: s,
				id: o,
				missing: new Set(r),
				disabled: i,
				onInvalidChange: a
			}
		})
	});
}
function O4({ schema: e, value: t, onChange: n, path: r, depth: i, context: a }) {
	let o = U4(e), s = H4(e), c = s.filter((e) => o.has(e.name) || e.name in t).sort((e, t) => Number(o.has(t.name)) - Number(o.has(e.name))), l = s.filter((e) => !o.has(e.name) && !(e.name in t));
	return /* @__PURE__ */ R("div", {
		className: "flex flex-col gap-4",
		children: [c.map((e) => /* @__PURE__ */ L(k4, {
			name: e.name,
			schema: e.schema,
			required: o.has(e.name),
			value: t[e.name],
			onChange: (r) => n({
				...t,
				[e.name]: r
			}),
			onRemove: () => {
				let { [e.name]: r, ...i } = t;
				n(i);
			},
			path: W4(r, e.name),
			depth: i,
			context: a
		}, e.name)), l.length > 0 && /* @__PURE__ */ L("div", {
			className: "flex flex-wrap gap-1.5",
			children: l.map((e) => /* @__PURE__ */ R(P, {
				type: "button",
				size: "xs",
				variant: "outline",
				disabled: a.disabled,
				onClick: () => n({
					...t,
					[e.name]: T4(e.schema, a.root)
				}),
				children: ["+ ", o4(e.name)]
			}, e.name))
		})]
	});
}
function k4({ name: e, schema: t, required: n, value: r, onChange: i, onRemove: a, path: o, depth: s, context: c }) {
	let l = C4(t, c.root), u = o4(e), d = `${c.id}-${o}`, f = c.missing.has(o), p = r4(l.description), m = [f ? `${d}-error` : void 0, p === void 0 ? void 0 : `${d}-help`].filter((e) => e !== void 0).join(" ") || void 0, h = {
		schema: l,
		value: r,
		onChange: i,
		id: d,
		label: u,
		required: n,
		invalid: f,
		describedBy: m,
		path: o,
		depth: s,
		context: c
	}, g = !V4(l, s) && !Array.isArray(l.enum) && !("const" in l) && B4(l) === "boolean", _ = n ? /* @__PURE__ */ L("span", {
		className: "text-2xs text-muted-foreground",
		children: "Required"
	}) : /* @__PURE__ */ L(P, {
		type: "button",
		size: "xs",
		variant: "ghost",
		className: "h-5",
		"aria-label": `Remove ${u}`,
		disabled: c.disabled,
		onClick: a,
		children: "Remove"
	});
	return /* @__PURE__ */ R("div", {
		className: "flex min-w-0 flex-col gap-1.5",
		children: [
			g ? /* @__PURE__ */ R("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ L(En, {
						id: d,
						checked: (r ?? T4(l, c.root)) === !0,
						disabled: c.disabled,
						"aria-invalid": f || void 0,
						"aria-describedby": m,
						onCheckedChange: (e) => i(e === !0)
					}),
					/* @__PURE__ */ L(Oe, {
						htmlFor: d,
						children: u
					}),
					/* @__PURE__ */ L("span", {
						className: "ml-auto",
						children: _
					})
				]
			}) : /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ L(Oe, {
					htmlFor: d,
					children: u
				}), /* @__PURE__ */ L("span", {
					className: "ml-auto",
					children: _
				})]
			}), /* @__PURE__ */ L(j4, { ...h })] }),
			p !== void 0 && /* @__PURE__ */ L("p", {
				id: `${d}-help`,
				className: "text-2xs leading-4 text-muted-foreground wrap-anywhere",
				children: p
			}),
			f && /* @__PURE__ */ R("p", {
				id: `${d}-error`,
				className: "text-2xs text-destructive",
				children: [
					"Enter a value for ",
					u,
					"."
				]
			})
		]
	});
}
function A4(e, t, n) {
	let { onInvalidChange: r } = e;
	d(() => {
		if (n) return r(t, !0), () => r(t, !1);
	}, [
		r,
		t,
		n
	]);
}
function j4(e) {
	let { schema: t, value: n, onChange: r, id: i, invalid: a, describedBy: o, context: s } = e, c = {
		id: i,
		"aria-label": e.named === !0 ? e.label : void 0,
		"aria-invalid": a || void 0,
		"aria-describedby": o
	};
	if (V4(t, e.depth)) return /* @__PURE__ */ L(P4, { ...e });
	if ("const" in t) return /* @__PURE__ */ L(B, {
		...c,
		value: i4(t.const),
		disabled: !0,
		readOnly: !0
	});
	if (Array.isArray(t.enum)) {
		let e = t.enum, i = n === void 0 ? t.default : n, a = e.findIndex((e) => e === i);
		return /* @__PURE__ */ R(ln, {
			value: a >= 0 ? String(a) : "",
			disabled: s.disabled || e.length === 0,
			onValueChange: (t) => {
				let n = e[Number(t)];
				F4(n) && r(n);
			},
			children: [/* @__PURE__ */ L(mn, {
				...c,
				className: "w-full",
				children: /* @__PURE__ */ L(hn, { placeholder: e.length === 0 ? "No options available" : "Choose…" })
			}), /* @__PURE__ */ L(dn, { children: e.map((e, t) => /* @__PURE__ */ L(fn, {
				value: String(t),
				children: i4(e)
			}, i4(e))) })]
		});
	}
	let l = B4(t);
	return l === "number" || l === "integer" ? /* @__PURE__ */ L(M4, {
		...e,
		integer: l === "integer"
	}) : l === "string" ? /* @__PURE__ */ L(B, {
		...c,
		type: t.format === "email" ? "email" : t.format === "uri" || t.format === "url" ? "url" : t.format === "date" ? "date" : "text",
		value: typeof n == "string" ? n : "",
		placeholder: t.default === void 0 ? void 0 : i4(t.default),
		disabled: s.disabled,
		onChange: (e) => r(e.target.value)
	}) : l === "array" && Q(t.items) ? /* @__PURE__ */ L(N4, {
		...e,
		items: t.items
	}) : l === "object" && Q(t.properties) ? /* @__PURE__ */ L("div", {
		role: "group",
		"aria-label": e.label,
		className: "ml-1.5 border-l pl-4",
		children: /* @__PURE__ */ L(O4, {
			schema: t,
			value: I4(n) ? n : {},
			onChange: r,
			path: e.path,
			depth: e.depth + 1,
			context: s
		})
	}) : /* @__PURE__ */ L(P4, { ...e });
}
function M4({ value: e, onChange: t, id: n, label: r, named: i, required: a, invalid: o, describedBy: s, path: c, context: l, schema: u, integer: d }) {
	let [f, p] = _(), m = f ?? (typeof e == "number" ? String(e) : ""), h = (e) => {
		if (e.trim() === "") return;
		let t = Number(e);
		return Number.isFinite(t) && (!d || Number.isInteger(t)) ? t : void 0;
	}, g = f !== void 0 && f.trim() === "", v = f !== void 0 && h(f) === void 0 && (!g || a !== !0);
	return A4(l, c, v), /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(B, {
		id: n,
		type: "number",
		"aria-label": i === !0 ? r : void 0,
		inputMode: d ? "numeric" : "decimal",
		step: d ? 1 : "any",
		value: m,
		placeholder: u.default === void 0 ? void 0 : i4(u.default),
		disabled: l.disabled,
		"aria-invalid": o || v || void 0,
		"aria-describedby": s,
		onChange: (e) => {
			p(e.target.value);
			let n = h(e.target.value);
			n === void 0 ? e.target.value.trim() === "" && t(null) : t(n);
		},
		onBlur: () => {
			v || p(void 0);
		}
	}), v && /* @__PURE__ */ L("p", {
		className: "text-2xs text-destructive",
		children: g ? `Enter ${d ? "a whole number" : "a number"} or remove this field.` : `Enter ${d ? "a whole number" : "a number"}.`
	})] });
}
function N4({ items: e, value: t, onChange: n, id: r, label: i, path: a, depth: o, context: s }) {
	let c = Array.isArray(t) ? t : [], l = C4(e, s.root);
	return /* @__PURE__ */ R("div", {
		role: "group",
		"aria-label": i,
		className: "flex flex-col gap-2",
		children: [c.map((e, t) => /* @__PURE__ */ R("div", {
			className: "flex items-start gap-2",
			children: [/* @__PURE__ */ L("div", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ L(j4, {
					schema: l,
					value: e,
					onChange: (e) => n(c.map((n, r) => r === t ? e : n)),
					id: `${r}-${t}`,
					label: `${i} ${t + 1}`,
					named: !0,
					invalid: !1,
					describedBy: void 0,
					path: `${a}/${t}`,
					depth: o + 1,
					context: s
				})
			}), /* @__PURE__ */ L(P, {
				type: "button",
				size: "xs",
				variant: "ghost",
				className: "mt-1.5",
				"aria-label": `Remove ${i} ${t + 1}`,
				disabled: s.disabled,
				onClick: () => n(c.filter((e, n) => n !== t)),
				children: "Remove"
			})]
		}, t)), /* @__PURE__ */ R(P, {
			type: "button",
			size: "xs",
			variant: "outline",
			className: "self-start",
			disabled: s.disabled,
			onClick: () => n([...c, T4(e, s.root)]),
			children: [
				"+ Add ",
				i.toLowerCase(),
				" item"
			]
		})]
	});
}
function P4({ schema: e, value: t, onChange: n, id: r, label: i, named: a, invalid: o, describedBy: s, path: c, context: l }) {
	let u = JSON.stringify(t ?? T4(e, l.root), null, 2), [d, f] = _(), p = d ?? u, m = d !== void 0 && Mn.isNone(L4(d));
	return A4(l, c, m), /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(Gn, {
		id: r,
		"aria-label": a === !0 ? i : void 0,
		className: "min-h-20",
		spellCheck: !1,
		value: p,
		disabled: l.disabled,
		"aria-invalid": o || m || void 0,
		"aria-describedby": s,
		onChange: (e) => {
			f(e.target.value);
			let t = L4(e.target.value);
			Mn.isSome(t) && n(t.value);
		},
		onBlur: () => {
			m || f(void 0);
		}
	}), /* @__PURE__ */ L("p", {
		className: ke("text-2xs", m ? "text-destructive" : "text-muted-foreground"),
		children: m ? "Enter valid JSON." : "JSON"
	})] });
}
var F4, I4, L4, R4, z4, B4, V4, H4, U4, W4, G4, K4, q4, J4 = G((() => {
	a4(), S4(), F4 = V.is(V.Json), I4 = (e) => typeof e == "object" && !!e && !Array.isArray(e), L4 = V.decodeUnknownOption(V.fromJsonString(V.Json)), R4 = 8, z4 = /^#\/(?:\$defs|definitions)\/(.+)$/, B4 = (e) => Array.isArray(e.type) ? e.type.find((e) => typeof e == "string" && e !== "null") : typeof e.type == "string" ? e.type : Q(e.properties) ? "object" : void 0, V4 = (e, t) => t > R4 || typeof e.$ref == "string" || Array.isArray(e.anyOf) || Array.isArray(e.oneOf) || Array.isArray(e.allOf) || Array.isArray(e.items), H4 = (e) => Object.entries(Q(e.properties) ? e.properties : {}).flatMap(([e, t]) => Q(t) ? [{
		name: e,
		schema: t
	}] : []), U4 = (e) => new Set(Array.isArray(e.required) ? e.required.filter((e) => typeof e == "string") : []), W4 = (e, t) => e === "" ? t : `${e}/${t}`, G4 = (e) => e == null || e === "", K4 = (e, t) => !V4(e, t) && !Array.isArray(e.enum) && !("const" in e) && B4(e) === "object" && Q(e.properties), q4 = (e, t) => !V4(e, t) && !Array.isArray(e.enum) && !("const" in e) && B4(e) === "array" && Q(e.items);
}));
// src/gateway/app/tools/tool-runner.tsx
function Y4({ reference: e }) {
	return /* @__PURE__ */ R("section", {
		"aria-label": "Call reference",
		className: "flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border px-3 py-2 text-xs text-muted-foreground",
		children: [/* @__PURE__ */ L("span", { children: "This call's reference in the activity log" }), /* @__PURE__ */ R("span", {
			className: "flex min-w-0 items-center gap-1",
			children: [/* @__PURE__ */ L("code", {
				className: "font-mono text-foreground wrap-anywhere",
				children: e
			}), /* @__PURE__ */ L(V2, {
				code: e,
				label: "Copy call reference",
				text: ""
			})]
		})]
	});
}
function X4({ workspace: e, app: t, id: n, answer: r, setAnswer: i }) {
	if (!r) return /* @__PURE__ */ L(Z0, {
		load: (r) => Z.toolApproval(e, t, n, r),
		children: (r) => r.status === "pending" ? r.request.requestId === n ? /* @__PURE__ */ L($2, {
			workspace: e,
			app: t,
			request: r.request,
			appName: r.appName,
			onAnswer: i
		}) : /* @__PURE__ */ L("p", {
			role: "alert",
			children: "The approval did not match this call."
		}) : /* @__PURE__ */ R("div", { children: [
			"This request is ",
			r.status,
			".",
			" ",
			/* @__PURE__ */ L(P, {
				size: "sm",
				variant: "outline",
				onClick: () => i({ status: "unavailable" }),
				children: "Dismiss"
			})
		] })
	});
	let a = r.status === "answered" ? r.result : void 0;
	return /* @__PURE__ */ R(I, { children: [r.reference && /* @__PURE__ */ L(Y4, { reference: r.reference }), a?.status === "completed" ? /* @__PURE__ */ R("section", {
		"aria-label": "Tool result",
		children: [a.toolError && /* @__PURE__ */ L("p", {
			role: "alert",
			children: "The tool reported an error."
		}), /* @__PURE__ */ L(H2, {
			code: JSON.stringify(a.value, null, 2),
			copyLabel: "Copy result"
		})]
	}) : /* @__PURE__ */ L("p", {
		role: "status",
		children: a ? a.status === "failed" ? a.reason === "context-changed" ? "The app or accounts changed. Review the call again." : a.reason === "expired" ? "The request expired." : a.context === "unconfirmed" ? "Could not confirm the app or accounts. The call was not resumed." : "The call failed. Check for changes before running it again." : a.status === "already-consumed" ? "This request was already answered." : a.status === "denied" ? "Request declined." : "Request cancelled." : "This request is no longer available."
	})] });
}
function Z4({ workspace: e, app: t, tool: n, version: r, kind: i, accounts: a }) {
	let [o, s] = _(), [c, l] = _(!1), [u, d] = _(!1), [f, p] = _(/* @__PURE__ */ new Set()), [m, h] = _(), [g, v] = _(), [y, b] = _(), [x, S] = _(), C = c || y !== void 0 && !x, [w, T] = _(), E = Re((e, t) => p((n) => {
		if (n.has(e) === t) return n;
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	})), D = n.inputSchema, O = w4(D), k = o ?? t3(n), A = u && k.mode === "form" ? E4(D, k.value) : [], j = u && k.mode === "form" && f.size > 0, M = (e) => {
		if (k.mode === "form" && e === "json") {
			if (f.size > 0) return d(!0);
			T(void 0), d(!1), s({
				mode: "json",
				text: JSON.stringify(k.value, null, 2)
			});
		}
		if (k.mode === "json" && e === "form") {
			let e = $4(k.text);
			if (Dn.isFailure(e)) return T("json");
			if (!Q(e.value)) return T("object");
			T(void 0), s({
				mode: "form",
				value: e.value
			});
		}
	}, N = /* @__PURE__ */ L(Gn, {
		"aria-label": "Input",
		className: "min-h-40",
		value: k.mode === "json" ? k.text : "",
		onChange: (e) => s({
			mode: "json",
			text: e.target.value
		}),
		spellCheck: !1,
		disabled: C
	});
	return /* @__PURE__ */ R("div", {
		"data-product-private": !0,
		className: "flex flex-col gap-4 mt-6 min-w-0 [&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere [&_pre]:text-2xs [&_pre]:bg-muted [&_pre]:p-3 [&_pre]:rounded-md",
		children: [
			/* @__PURE__ */ R("form", {
				noValidate: !0,
				onSubmit: async (a) => {
					if (a.preventDefault(), C) return;
					T(void 0);
					let o;
					if (k.mode === "form") {
						if (d(!0), f.size > 0 || E4(D, k.value).length > 0) return;
						o = k.value;
					} else {
						let e = $4(k.text);
						if (Dn.isFailure(e)) {
							T("json");
							return;
						}
						o = e.value;
					}
					l(!0), h(void 0), b(void 0), S(void 0), v(void 0);
					let s = await Z.runTool(e, t, {
						tool: n.name,
						version: r,
						kind: i,
						input: o
					});
					l(!1), s.ok ? s.data.status === "approval-required" ? b(s.data.requestId) : (h(JSON.stringify(s.data.value, null, 2)), v(s.data.reference)) : T(Qh(s.error) + " Check whether the tool ran before trying again.");
				},
				children: [/* @__PURE__ */ R(yr.Root, {
					value: k.mode,
					onValueChange: M,
					className: "flex flex-col gap-2",
					children: [
						/* @__PURE__ */ R("div", {
							className: "flex min-h-7 items-end justify-between gap-3",
							children: [/* @__PURE__ */ L("h3", {
								className: "text-sm font-medium",
								children: "Input"
							}), O && /* @__PURE__ */ R(yr.List, {
								"aria-label": "Input format",
								className: "flex h-7 shrink-0 rounded-md bg-muted p-0.5",
								children: [/* @__PURE__ */ L(yr.Tab, {
									value: "form",
									className: "cursor-pointer rounded px-2.5 text-xs data-active:bg-background data-active:shadow-sm",
									disabled: C,
									children: "Form"
								}), /* @__PURE__ */ L(yr.Tab, {
									value: "json",
									className: "cursor-pointer rounded px-2.5 text-xs data-active:bg-background data-active:shadow-sm",
									disabled: C,
									children: "JSON"
								})]
							})]
						}),
						a !== void 0 && a.length > 0 && /* @__PURE__ */ R("div", {
							className: "flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground wrap-anywhere",
							children: ["Running as", /* @__PURE__ */ L("span", {
								className: "font-medium text-foreground",
								children: a.join(", ")
							})]
						}),
						/* @__PURE__ */ L(yr.Panel, {
							value: "form",
							children: k.mode === "form" && /* @__PURE__ */ L(D4, {
								schema: D,
								value: k.value,
								onChange: (e) => s({
									mode: "form",
									value: e
								}),
								missing: A,
								disabled: C,
								onInvalidChange: E
							})
						}),
						/* @__PURE__ */ L(yr.Panel, {
							value: "json",
							children: N
						})
					]
				}), /* @__PURE__ */ L(P, {
					type: "submit",
					className: "mt-3",
					disabled: C,
					children: c ? "Running…" : "Run tool"
				})]
			}),
			j ? /* @__PURE__ */ R("p", {
				role: "alert",
				className: "text-destructive text-sm",
				children: [
					"Fix the ",
					f.size === 1 ? "field" : "fields",
					" marked invalid."
				]
			}) : A.length > 0 ? /* @__PURE__ */ R("p", {
				role: "alert",
				className: "text-destructive text-sm",
				children: [
					"Fill in the required ",
					A.length === 1 ? "field" : "fields",
					"."
				]
			}) : w === "json" ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-destructive text-sm",
				children: "Enter valid JSON."
			}) : w === "object" ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-destructive text-sm",
				children: "Enter a JSON object to use the form."
			}) : w === void 0 ? null : /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-destructive",
				children: w
			}),
			g !== void 0 && /* @__PURE__ */ L(Y4, { reference: g }),
			y !== void 0 && /* @__PURE__ */ L(X4, {
				id: y,
				answer: x,
				setAnswer: S,
				workspace: e,
				app: t
			}, y),
			m !== void 0 && /* @__PURE__ */ L("section", {
				"aria-label": "Tool result",
				children: /* @__PURE__ */ L(H2, {
					code: m,
					copyLabel: "Copy result"
				})
			})
		]
	});
}
var Q4, $4, e3, t3, n3 = G((() => {
	B_(), Ag(), nv(), n4(), U2(), a4(), J4(), Q4 = V.is(V.Json), $4 = V.decodeUnknownExit(V.fromJsonString(V.Json)), e3 = (e, t, n = 0) => {
		if (!Q(e) || n > 4) return null;
		let r = C4(e, t);
		if (Q4(r.default)) return r.default;
		if (Q4(r.const)) return r.const;
		if (Array.isArray(r.enum) && Q4(r.enum[0])) return r.enum[0];
		let i = Array.isArray(r.anyOf) ? r.anyOf : r.oneOf;
		if (Array.isArray(i) && i.length > 0 && !Q(r.properties)) return e3(i[0], t, n + 1);
		switch (Array.isArray(r.type) ? r.type.find((e) => e !== "null") : r.type ?? (Q(r.properties) ? "object" : void 0)) {
			case "object": {
				let e = Q(r.properties) ? r.properties : {}, i = Array.isArray(r.required) ? r.required : [];
				return Object.fromEntries(i.filter((e) => typeof e == "string").map((r) => [r, e3(e[r], t, n + 1)]));
			}
			case "array": return [];
			case "string": return "";
			case "number":
			case "integer": return 0;
			case "boolean": return !1;
			default: return null;
		}
	}, t3 = (e) => {
		let t = e?.inputSchema, n = Q(t) ? t : {}, r = e === void 0 ? {} : e3(t, n), i = Q(r) ? r : {};
		return w4(t) ? {
			mode: "form",
			value: i
		} : {
			mode: "json",
			text: JSON.stringify(i, null, 2)
		};
	};
}));
// src/gateway/app/tools/app-section-header.tsx
function r3({ children: e, className: t }) {
	return /* @__PURE__ */ L("header", {
		className: ke("flex min-h-12 min-w-0 shrink-0 items-center justify-between gap-3 border-b px-4 py-2 text-sm max-md:px-3", t),
		children: e
	});
}
function i3({ children: e, className: t }) {
	return /* @__PURE__ */ L("h2", {
		className: ke("min-w-0 text-sm font-medium", t),
		children: e
	});
}
var a3 = G((() => {}));
// src/gateway/app/tools/tools.tsx
function o3() {
	return /* @__PURE__ */ L(Y0, {
		label: "Loading tools",
		children: /* @__PURE__ */ L("div", {
			className: "@container flex min-h-0 flex-1",
			children: /* @__PURE__ */ R("div", {
				className: _3,
				"aria-hidden": !0,
				children: [/* @__PURE__ */ R("div", {
					className: "bg-muted/15 @max-[590px]:hidden",
					children: [
						/* @__PURE__ */ L(r3, { children: /* @__PURE__ */ L(i3, { children: "Tools" }) }),
						/* @__PURE__ */ L("div", {
							className: "border-b p-2",
							children: /* @__PURE__ */ L(Ze, { className: "h-7 w-full" })
						}),
						/* @__PURE__ */ R("div", {
							className: "space-y-5 p-4",
							children: [
								/* @__PURE__ */ L(Ze, { className: "h-3 w-3/4" }),
								/* @__PURE__ */ L(Ze, { className: "h-3 w-2/3" }),
								/* @__PURE__ */ L(Ze, { className: "h-3 w-1/2" })
							]
						})
					]
				}), /* @__PURE__ */ R("div", {
					className: "min-w-0 border-l @max-[590px]:border-0",
					children: [/* @__PURE__ */ L(r3, { children: /* @__PURE__ */ L(Ze, { className: "h-3 w-36" }) }), /* @__PURE__ */ R("div", {
						className: "space-y-5 px-4 pt-5",
						children: [
							/* @__PURE__ */ R("div", {
								className: "flex items-center gap-3.5",
								children: [/* @__PURE__ */ L(Ze, {
									shape: "card",
									className: "size-10"
								}), /* @__PURE__ */ R("div", {
									className: "flex-1 space-y-2",
									children: [/* @__PURE__ */ L(Ze, { className: "h-5 w-1/3" }), /* @__PURE__ */ L(Ze, { className: "h-3 w-1/4" })]
								})]
							}),
							/* @__PURE__ */ L(Ze, { className: "h-3 w-3/4" }),
							/* @__PURE__ */ L(Ze, { className: "h-3 w-1/2" })
						]
					})]
				})]
			})
		})
	});
}
function s3({ items: e, routers: t, filterKey: n, empty: r, children: i }) {
	let [a, o] = Mv(n, ""), s = u(a), [c, l] = _(!1), [d, f] = _(() => /* @__PURE__ */ new Set()), p = new Map(t.map((e) => [e.path, e])), m = e.filter((e) => [
		e.name,
		e.title,
		e.description
	].some((e) => e?.toLowerCase().includes(s.toLowerCase()))), [h, g] = _(m[0]?.name), v = l3(m, p), { leafLabels: y } = f3(l3(e, p)), b = d3(v), x = e.find((e) => e.name === h) ?? m[0], S = /* @__PURE__ */ L(P, {
		variant: "ghost",
		size: "icon-sm",
		className: "-ml-2 hidden shrink-0 @max-[590px]:inline-flex",
		"aria-label": c ? "Hide tools list" : `Show all ${e.length} tools`,
		"aria-expanded": c,
		"aria-controls": "tools-list-panel",
		onClick: () => l((e) => !e),
		children: /* @__PURE__ */ L(Xa, {
			size: 18,
			"aria-hidden": !0
		})
	}), C = b.length > 0 && b.every((e) => d.has(e)), w = (t) => /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(r3, { children: [
			t,
			/* @__PURE__ */ L(i3, {
				className: "flex-1",
				children: "Tools"
			}),
			/* @__PURE__ */ R("span", {
				className: "font-normal tabular-nums text-muted-foreground",
				children: [m.length, s ? ` / ${e.length}` : ""]
			}),
			b.length > 0 && !s && /* @__PURE__ */ L(P, {
				variant: "ghost",
				size: "xs",
				className: "-mr-2",
				onClick: () => f(C ? /* @__PURE__ */ new Set() : new Set(b)),
				children: C ? "Expand all" : "Collapse all"
			})
		] }),
		/* @__PURE__ */ L("div", {
			className: "shrink-0 border-b p-2",
			children: /* @__PURE__ */ L(B, {
				type: "search",
				"aria-label": "Search tools",
				value: a,
				onChange: (e) => o(e.target.value),
				placeholder: "Search tools…"
			})
		}),
		/* @__PURE__ */ L("nav", {
			"aria-label": "Tools",
			className: "min-h-0 flex-1 overflow-auto p-2",
			children: m.length === 0 ? /* @__PURE__ */ L(tv, { children: "No matching tools. Try another name." }) : /* @__PURE__ */ L(p3, {
				nodes: v,
				depth: 0,
				current: x?.name,
				collapsed: s ? /* @__PURE__ */ new Set() : d,
				onToggle: (e) => f((t) => {
					let n = new Set(t);
					return n.delete(e) || n.add(e), n;
				}),
				onSelect: (e) => {
					l(!1), g(e);
				}
			})
		})
	] });
	return /* @__PURE__ */ L("div", {
		className: "@container relative flex min-h-0 flex-1 flex-col",
		onKeyDown: (e) => {
			e.key === "Escape" && c && (e.stopPropagation(), l(!1));
		},
		children: e.length === 0 ? /* @__PURE__ */ L(tv, { children: r }) : /* @__PURE__ */ R("div", {
			className: _3,
			children: [
				/* @__PURE__ */ L("aside", {
					className: "flex min-h-0 flex-col bg-muted/15 @max-[590px]:hidden",
					children: w()
				}),
				c && /* @__PURE__ */ L("div", {
					id: "tools-list-panel",
					className: "absolute inset-0 z-30 hidden min-h-0 flex-col bg-background @max-[590px]:flex",
					children: w(S)
				}),
				/* @__PURE__ */ L("div", {
					className: "flex min-h-0 min-w-0 flex-col border-l @max-[590px]:border-0",
					children: x ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R(r3, { children: [
						S,
						/* @__PURE__ */ L(i3, {
							className: "min-w-0 flex-1 truncate font-mono text-muted-foreground",
							children: x.name
						}),
						/* @__PURE__ */ L(V2, {
							code: x.name,
							label: "Copy tool name",
							text: "Copy name"
						})
					] }), /* @__PURE__ */ L("div", {
						className: "min-h-0 flex-1 overflow-auto px-4 pt-5 pb-10",
						children: /* @__PURE__ */ R("div", {
							className: "max-w-3xl",
							children: [
								/* @__PURE__ */ L(g3, {
									tool: x,
									label: y.get(x.name)
								}),
								!x3(x.description, S3(x, y.get(x.name))) && /* @__PURE__ */ L(c3, { description: x.description }),
								i(x)
							]
						})
					}, x.name)] }) : /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R(r3, { children: [S, /* @__PURE__ */ L(i3, { children: "Tools" })] }), /* @__PURE__ */ L(tv, { children: "No matching tools. Try another name." })] })
				})
			]
		})
	});
}
function c3({ description: e }) {
	let [t, n] = _(!1), r = e || "This tool does not include a description.", i = r.length > 360 || r.split(/\r?\n/).length > 6;
	return /* @__PURE__ */ R("div", {
		className: "text-muted-foreground text-sm leading-relaxed mt-5 wrap-anywhere [&_p]:[margin:0_0_9px] [&_p:last-child]:mb-0 [&_ul]:[margin:6px_0_9px_18px] [&_ol]:[margin:6px_0_9px_18px] [&_code]:font-mono [&_code]:text-2xs [&_a]:underline [&_a]:underline-offset-2 [&_h1]:text-foreground [&_h1]:text-sm [&_h1]:font-semibold [&_h1]:[margin:10px_0_5px] [&_h2]:text-foreground [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:[margin:10px_0_5px] [&_h3]:text-foreground [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:[margin:10px_0_5px]",
		children: [/* @__PURE__ */ L("div", {
			className: ke(i && !t && "relative max-h-28 overflow-hidden after:absolute after:inset-x-0 after:bottom-0 after:h-8 after:bg-linear-to-b after:from-transparent after:to-background after:pointer-events-none"),
			children: zv(r)
		}), i && /* @__PURE__ */ L(P, {
			type: "button",
			variant: "ghost",
			size: "xs",
			className: "mt-1.5 h-auto relative z-1",
			"aria-expanded": t,
			onClick: () => n((e) => !e),
			children: t ? "Show less" : "Show more"
		})]
	});
}
function l3(e, t) {
	return u3(e.map((e) => ({
		tool: e,
		segments: e.name.split(".")
	})), "", "", "", t);
}
function u3(e, t, n, r, i) {
	let a = n === "" ? e : e.map((e) => y3(e, n)), o = /* @__PURE__ */ new Map();
	for (let e of a) {
		let t = e.segments.length === 1 ? v3(e.segments[0]) : void 0;
		t !== void 0 && o.set(t, (o.get(t) ?? 0) + 1);
	}
	let s = [], c = /* @__PURE__ */ new Map();
	for (let e of a) {
		let [t = "", ...n] = e.segments, r = n.length === 0 ? v3(t) : void 0, i = n.length > 0 ? {
			group: t,
			segments: n,
			router: !0
		} : r !== void 0 && (o.get(r) ?? 0) > 1 ? {
			group: r,
			segments: [t.slice(r.length + 1)],
			router: !1
		} : void 0;
		if (i === void 0) {
			s.push({ entry: e });
			continue;
		}
		let a = c.get(i.group);
		a === void 0 ? (c.set(i.group, [{
			tool: e.tool,
			segments: i.segments
		}]), s.push({
			group: i.group,
			router: i.router
		})) : a.push({
			tool: e.tool,
			segments: i.segments
		});
	}
	return s.map((e) => {
		if ("entry" in e) return {
			kind: "tool",
			tool: e.entry.tool,
			label: o4(e.entry.segments[0])
		};
		let n = c.get(e.group) ?? [], a = t === "" ? e.group : `${t}/${e.group}`, o = e.router && r !== void 0 ? r === "" ? e.group : `${r}.${e.group}` : void 0, s = o === void 0 ? void 0 : i.get(o);
		return {
			kind: "group",
			key: a,
			label: s?.title ?? o4(e.group),
			description: s?.description,
			children: u3(n, a, e.group, o, i),
			size: n.length
		};
	});
}
function d3(e) {
	return e.flatMap((e) => e.kind === "group" ? [e.key, ...d3(e.children)] : []);
}
function f3(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		for (let r of e) r.kind === "group" ? n(r.children) : t.set(r.tool.name, r.label);
	};
	return n(e), { leafLabels: t };
}
function p3({ nodes: e, depth: t, current: n, collapsed: r, onToggle: i, onSelect: a }) {
	return /* @__PURE__ */ L("ul", {
		className: ke("space-y-px", t > 0 && "ml-[15px] border-l pl-1.5"),
		children: e.map((e) => e.kind === "group" ? /* @__PURE__ */ R("li", { children: [
			/* @__PURE__ */ R("button", {
				type: "button",
				"aria-expanded": !r.has(e.key),
				onClick: () => i(e.key),
				className: "flex min-h-7.5 w-full items-center gap-1.5 rounded-md px-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-ring @max-[590px]:min-h-11",
				children: [
					/* @__PURE__ */ L(qi, {
						size: 14,
						className: ke("shrink-0 text-muted-foreground transition-transform", !r.has(e.key) && "rotate-90"),
						"aria-hidden": !0
					}),
					/* @__PURE__ */ L("span", {
						className: "min-w-0 flex-1 truncate",
						children: e.label
					}),
					/* @__PURE__ */ L("span", {
						className: "text-2xs font-normal tabular-nums text-muted-foreground",
						children: e.size
					})
				]
			}),
			e.description !== void 0 && !r.has(e.key) && /* @__PURE__ */ L("p", {
				className: "mb-1 ml-[22px] line-clamp-2 pr-2 text-xs leading-normal text-muted-foreground",
				children: e.description
			}),
			!r.has(e.key) && /* @__PURE__ */ L(p3, {
				nodes: e.children,
				depth: t + 1,
				current: n,
				collapsed: r,
				onToggle: i,
				onSelect: a
			})
		] }, `group:${e.key}`) : /* @__PURE__ */ L("li", { children: /* @__PURE__ */ R("button", {
			type: "button",
			"aria-label": e.tool.name,
			"aria-pressed": n === e.tool.name,
			onClick: () => a(e.tool.name),
			className: ke("flex min-h-7.5 w-full items-center gap-2 rounded-md px-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-ring @max-[590px]:min-h-11", n === e.tool.name && "bg-muted font-medium text-foreground"),
			children: [/* @__PURE__ */ L(h3, {
				effect: m3(e.tool),
				size: 14,
				strokeWidth: 1.7,
				className: "shrink-0 opacity-70",
				"aria-hidden": !0
			}), /* @__PURE__ */ L("span", {
				className: "truncate",
				children: e.label
			})]
		}) }, `tool:${e.tool.name}`))
	});
}
function m3(e) {
	let t = e.readOnly ?? e.annotations?.readOnlyHint;
	return t === !0 ? "read" : e.annotations?.destructiveHint === !0 ? "delete" : t === !1 ? "change" : "unknown";
}
function h3({ effect: e, ...t }) {
	switch (e) {
		case "read": return /* @__PURE__ */ L(_a, { ...t });
		case "delete": return /* @__PURE__ */ L(Ho, { ...t });
		case "change": return /* @__PURE__ */ L($a, { ...t });
		case "unknown": return /* @__PURE__ */ L(aa, { ...t });
	}
}
function g3({ tool: e, label: t }) {
	let n = m3(e), r = b3[n];
	return /* @__PURE__ */ R("div", {
		className: "flex items-start gap-3.5",
		children: [/* @__PURE__ */ L("span", {
			className: "flex size-10 shrink-0 items-center justify-center rounded-xl border bg-muted/40 text-muted-foreground",
			children: /* @__PURE__ */ L(h3, {
				effect: n,
				size: 19,
				strokeWidth: 1.7,
				"aria-hidden": !0
			})
		}), /* @__PURE__ */ R("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ L("h2", {
				className: "text-xl font-semibold tracking-tight wrap-anywhere",
				children: S3(e, t)
			}), /* @__PURE__ */ R("div", {
				className: "mt-1 flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ L("code", {
					className: "font-mono text-xs text-muted-foreground wrap-anywhere",
					children: e.name
				}), r.label !== void 0 && /* @__PURE__ */ L("span", {
					className: ke("rounded-md px-1.5 py-0.5 text-2xs font-medium", r.badge),
					children: r.label
				})]
			})]
		})]
	});
}
var _3, v3, y3, b3, x3, S3, C3 = G((() => {
	Pv(), J(), X0(), Vv(), nv(), a3(), U2(), S4(), _3 = "grid min-h-0 flex-1 grid-cols-[clamp(14rem,35%,17rem)_minmax(0,1fr)] overflow-hidden @max-[590px]:grid-cols-1", v3 = (e) => {
		let t = e.indexOf("_");
		return t > 0 && t < e.length - 1 ? e.slice(0, t) : void 0;
	}, y3 = (e, t) => {
		let [n, ...r] = e.segments;
		if (n === void 0 || r.length > 0) return e;
		let i = v3(n);
		return i !== void 0 && i.toLowerCase() === t.toLowerCase() ? {
			tool: e.tool,
			segments: [n.slice(i.length + 1)]
		} : e;
	}, b3 = {
		read: {
			label: "Only reads data",
			badge: "bg-primary/10 text-primary"
		},
		change: {
			label: "Makes changes",
			badge: "bg-warning/10 text-warning"
		},
		delete: {
			label: "Can delete data",
			badge: "bg-destructive/10 text-destructive"
		},
		unknown: {}
	}, x3 = (e, t) => e.trim().replace(/[.\s]+$/, "").toLowerCase() === t.trim().toLowerCase(), S3 = (e, t) => e.title ?? e.annotations?.title ?? t ?? o4(e.name);
}));
// src/gateway/app/tools/app-tool-browser.tsx
function w3({ catalog: e, workspace: t, app: n, accounts: r }) {
	return /* @__PURE__ */ L(s3, {
		items: e.items,
		routers: e.routers,
		filterKey: "appToolSearch",
		empty: "No tools in this version.",
		children: (i) => /* @__PURE__ */ L(Z0, {
			load: (r) => Z.appTool(t, n, i.name, e.version, r),
			children: (a) => a.name === i.name ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(m4, { tool: a }), /* @__PURE__ */ L(Z4, {
				tool: a,
				workspace: t,
				app: n,
				version: e.version,
				kind: i.readOnly === !0 ? "query" : "mutation",
				accounts: r
			})] }) : /* @__PURE__ */ L("p", {
				role: "alert",
				children: "The tool definition does not match the selected tool."
			})
		}, i.name)
	});
}
var T3 = G((() => {
	B_(), nv(), n3(), S4(), C3();
}));
// src/gateway/app/AppCatalog.tsx
function E3(e, t, n) {
	return {
		tools: z.make(H.promise((r) => Z.listAppTools(e, t, n ? { version: n } : void 0, { signal: r }))).pipe(z.setIdleTTL(6e4)),
		skills: z.make(H.promise((n) => Z.appSection(e, t, "skills", n))).pipe(z.setIdleTTL(6e4)),
		workflows: z.make(H.promise((n) => Z.appSection(e, t, "workflows", n))).pipe(z.setIdleTTL(6e4))
	};
}
function D3({ items: e }) {
	return e.length ? /* @__PURE__ */ R("ul", {
		className: "divide-y",
		children: [e.slice(0, 4).map((e) => /* @__PURE__ */ R("li", {
			className: "py-2",
			children: [/* @__PURE__ */ L("p", {
				className: "truncate text-sm",
				children: e.title || e.name
			}), e.description && /* @__PURE__ */ L("p", {
				className: "truncate text-xs text-muted-foreground",
				children: e.description
			})]
		}, e.name)), e.length > 4 && /* @__PURE__ */ R("li", {
			className: "py-2 text-xs text-muted-foreground",
			children: [
				"+",
				e.length - 4,
				" more"
			]
		})]
	}) : /* @__PURE__ */ L("span", {
		className: "text-xs text-muted-foreground",
		children: "None in this version"
	});
}
function O3({ workspace: e, app: t, catalog: n, selected: r, file: i, onSelect: a }) {
	return /* @__PURE__ */ L("div", {
		className: "space-y-3",
		children: /* @__PURE__ */ L(Q0, {
			atom: n.skills,
			children: ({ skills: n, version: o }) => n.length ? r ? /* @__PURE__ */ L(Z0, {
				load: (n) => Z.appSkill(e, t, r, o, i, n),
				children: (e) => /* @__PURE__ */ L(k3, {
					doc: e,
					onSelect: (e) => a(r, e)
				})
			}, JSON.stringify([
				o,
				r,
				i
			])) : /* @__PURE__ */ L("div", {
				className: "divide-y",
				children: n.map((e) => /* @__PURE__ */ R("button", {
					type: "button",
					className: "block w-full cursor-pointer space-y-1 rounded-lg p-3 text-start hover:bg-muted",
					onClick: () => a(e.name),
					children: [/* @__PURE__ */ L("span", {
						className: "font-medium",
						children: e.name
					}), /* @__PURE__ */ L("span", {
						className: "block text-xs text-muted-foreground",
						children: e.description
					})]
				}, e.name))
			}) : /* @__PURE__ */ L(tv, { children: "No skills in this version." })
		})
	});
}
function k3({ doc: e, onSelect: t }) {
	let [n, r] = _(!1), i = A3(e.file);
	return /* @__PURE__ */ R("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ R("div", {
			className: "flex items-center gap-3",
			children: [e.files.length > 1 && /* @__PURE__ */ L("div", {
				className: "flex min-w-0 flex-wrap gap-1",
				children: e.files.map((n) => n === e.file ? /* @__PURE__ */ L("span", {
					"aria-current": "page",
					className: "rounded-md bg-muted px-2 py-1 text-sm font-medium wrap-anywhere",
					children: n
				}, n) : /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "ghost",
					onClick: () => t(n),
					children: n
				}, n))
			}), i && /* @__PURE__ */ L(P, {
				size: "sm",
				className: "ms-auto",
				variant: n ? "secondary" : "outline",
				"aria-pressed": n,
				onClick: () => r(!n),
				children: "Raw"
			})]
		}), i && !n ? /* @__PURE__ */ L("article", {
			className: "chat-markdown text-sm leading-relaxed wrap-anywhere",
			children: zv(tr(e.content))
		}) : /* @__PURE__ */ L("pre", {
			className: "rounded-lg border bg-muted/20 p-3 font-mono text-xs leading-5 whitespace-pre-wrap wrap-anywhere",
			children: e.content
		})]
	});
}
var A3, j3 = G((() => {
	Vv(), B_(), nv(), A3 = (e) => /\.(md|markdown)$/i.test(e);
}));
// src/gateway/app/AppActions.tsx
function M3({ label: e, confirm: t, disabled: n, onBusyChange: r, request: i, done: a }) {
	let [o, s] = _(!1), [c, l] = _();
	return /* @__PURE__ */ R("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			disabled: n || o,
			onClick: async () => {
				s(!0), r?.(!0), l(void 0);
				try {
					if (t && !await k().dialogs.confirm(t, { initialFocus: "cancel" })) return;
					let e = await i();
					if (!e.ok) {
						l(Qh(e.error));
						return;
					}
					await a(e.data);
				} catch (e) {
					l(e instanceof Error ? e.message : "Could not confirm this action. Check its status before retrying.");
				} finally {
					s(!1), r?.(!1);
				}
			},
			children: o ? "Working…" : e
		}), c && /* @__PURE__ */ L("p", {
			role: "alert",
			className: "text-xs text-destructive",
			children: c
		})]
	});
}
function N3() {
	let [e, t] = _(0);
	return {
		revision: e,
		refresh: () => t((e) => e + 1),
		saved: (e) => {
			U.add({
				title: e,
				type: "success"
			}), t((e) => e + 1);
		}
	};
}
var P3 = G((() => {
	Ag();
}));
// src/gateway/app/appSourceDraft.ts
function F3(e, t, n) {
	return e.map((e) => e.path === t && "content" in e && !e.encoding ? {
		path: t,
		content: n
	} : e);
}
function I3(e, t) {
	return t.length !== e.length || t.some((t, n) => {
		let r = e[n];
		return t === r ? !1 : !r || t.path !== r.path || "object" in t || "object" in r || t.encoding !== r.encoding || t.content !== r.content;
	});
}
function L3(e, t, n) {
	return e ? "Unsaved changes" : n === void 0 ? "Not deployed" : n === null ? "Deployed revision unknown" : n === t ? "Up to date" : "Undeployed changes";
}
// src/gateway/app/AppSourceEditor.tsx
function R3(e) {
	return /* @__PURE__ */ L(Z0, {
		load: (t) => Z.appSection(e.workspace, e.app, "workspace", t),
		children: (t) => /* @__PURE__ */ L(z3, {
			...e,
			source: t
		})
	});
}
function z3({ workspace: e, appName: t, workspaceName: r, active: i, origin: a, app: o, source: s, initialPath: c, newSkill: l, refresh: u, guard: d, wordWrap: f, toggleWrap: m }) {
	let [h, g] = _(s.files), [v, y] = _(c ?? s.files[0].path), [b, x] = _(""), [S, C] = _(""), [w, T] = _(!1), [E, D] = _(), O = h.find((e) => e.path === v), [A, j] = _(l ?? !1), [M, N] = _(0), [ee, te] = _(!1), ne = I3(s.files, h), re = s.revision.commit, F = w || ee, ie = ne || !!S.trim() || !!b.trim(), ae = b.trim(), oe = l ? `skills/${ae}/SKILL.md` : ae, se = ae.length > 0 && !h.some((e) => e.path === oe) && !oe.split("/").some((e) => !e || e === "." || e === "..") && (!l || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(ae)), z = async () => !F && (!ie || await k().dialogs.confirm("Discard unsaved source changes?", { initialFocus: "cancel" }));
	p(d, () => ({ canLeave: z })), pe({
		shouldBlockFn: async () => !await z(),
		enableBeforeUnload: () => F || ie
	});
	let ce = async () => {
		await z() && (g(s.files), y(s.files.find((e) => e.path === v)?.path ?? s.files[0].path), N((e) => e + 1), x(""), C(""), j(!1), D(void 0));
	}, le = async () => {
		T(!0), D(void 0);
		try {
			let t = await Z.commitSource(e, o, s.revision.commit, h, S.trim());
			t.ok ? (U.add({
				type: "success",
				title: "Changes saved to Fide. Deploy to update the running app."
			}), u(v)) : D(Qh(t.error));
		} catch (e) {
			D(e instanceof Error ? e.message : "Could not confirm the save. Check the workspace copy before retrying.");
		}
		T(!1);
	}, ue = (n) => {
		let a = n === re, c = L3(ne, re, i ? n : void 0);
		return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(Ke, {
			size: "sm",
			variant: ne || !a ? "warning" : "success",
			children: c
		}), s.canEdit && /* @__PURE__ */ L(M3, {
			disabled: a || ie || F,
			onBusyChange: te,
			label: "Deploy changes",
			confirm: `Deploy changes to ${t}? This updates the app for everyone using it in ${r}, including their agents.`,
			request: () => Z.deploySource(e, o, re),
			done: () => {
				u(v), U.add({
					type: "success",
					title: "App deployed"
				});
			}
		})] });
	};
	return /* @__PURE__ */ R("section", {
		className: "flex min-h-80 flex-1 flex-col gap-3",
		children: [
			/* @__PURE__ */ R("div", {
				className: "space-y-1",
				children: [
					/* @__PURE__ */ R("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ R("span", {
								className: "me-auto flex min-w-0 items-center gap-2",
								children: [
									/* @__PURE__ */ L(na, {
										className: "size-4 shrink-0",
										"aria-hidden": !0
									}),
									" ",
									/* @__PURE__ */ R("span", {
										className: "truncate",
										children: ["Hosted by Fide · ", r]
									}),
									/* @__PURE__ */ L("code", {
										className: "text-xs text-muted-foreground",
										children: re.slice(0, 8)
									})
								]
							}),
							!s.canEdit && /* @__PURE__ */ L(Ke, {
								size: "sm",
								variant: "outline",
								children: "Read-only"
							}),
							i ? /* @__PURE__ */ L(Z0, {
								load: (t) => Z.appSource(e, o, i, t),
								children: (e) => ue(e.sourceCommit)
							}, i) : ue(null)
						]
					}),
					s.canEdit && /* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: "Save changes to your workspace’s private copy. Deploy to update the app for everyone using it."
					}),
					a && /* @__PURE__ */ L(dy, { origin: a })
				]
			}),
			s.canEdit && A && /* @__PURE__ */ R("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ L(B, {
						"aria-label": l ? "Skill name" : "File path",
						placeholder: l ? "Skill name, e.g. review-issues" : "New file path",
						value: b,
						disabled: F,
						onChange: (e) => x(e.target.value)
					}),
					/* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						disabled: !se || F,
						onClick: () => {
							g([...h, {
								path: oe,
								content: l ? `---\nname: ${ae}\ndescription: Describe when to use this skill\n---\n\n` : ""
							}]), y(oe), j(!1), x("");
						},
						children: l ? "Add skill" : "Add file"
					}),
					/* @__PURE__ */ L(P, {
						size: "sm",
						variant: "ghost",
						disabled: F,
						onClick: () => {
							j(!1), x("");
						},
						children: "Cancel"
					})
				]
			}),
			/* @__PURE__ */ L($n, {
				paths: h.map((e) => e.path),
				path: v,
				onSelect: y,
				label: "Working files",
				disabled: F,
				children: /* @__PURE__ */ R("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ R(br, {
						root: t,
						path: v,
						contents: O && "content" in O && !O.encoding ? O.content : void 0,
						wordWrap: f,
						toggleWrap: m,
						children: [s.canEdit && !A && /* @__PURE__ */ L(P, {
							size: "sm",
							variant: "outline",
							disabled: F,
							onClick: () => j(!0),
							children: l ? "Add skill" : "Add file"
						}), s.canEdit && O && /* @__PURE__ */ L(P, {
							variant: "destructive-outline",
							size: "sm",
							disabled: F || h.length === 1,
							onClick: () => {
								let e = h.filter((e) => e.path !== v);
								g(e), y(e[0].path);
							},
							children: "Delete file"
						})]
					}), O ? "object" in O || O.encoding ? /* @__PURE__ */ L("p", {
						className: "p-4",
						children: "Binary file · kept unchanged"
					}) : /* @__PURE__ */ L("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: /* @__PURE__ */ L(n, {
							fallback: /* @__PURE__ */ L(Y0, { label: "Opening editor" }),
							children: /* @__PURE__ */ L(Qn, {
								path: v,
								contents: O.content,
								wordWrap: f,
								onChange: s.canEdit ? (e) => g((t) => F3(t, v, e)) : void 0
							}, JSON.stringify([M, v]))
						})
					}) : /* @__PURE__ */ L("p", {
						className: "p-4",
						children: "This file is missing from the working source."
					})]
				})
			}),
			E && /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-destructive",
				children: E
			}),
			s.canEdit && /* @__PURE__ */ R("div", {
				className: "mt-auto flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ L(B, {
						className: "min-w-32 flex-1",
						placeholder: "Describe your changes",
						"aria-label": "Describe your changes",
						value: S,
						disabled: F,
						onChange: (e) => C(e.target.value)
					}),
					/* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						disabled: F || !ie,
						onClick: () => void ce(),
						children: "Discard"
					}),
					/* @__PURE__ */ L(P, {
						size: "sm",
						disabled: !ne || F || !S.trim() || !!b.trim(),
						onClick: () => void le(),
						children: w ? "Saving…" : "Save changes"
					})
				]
			})
		]
	});
}
var B3 = G((() => {
	J(), gy(), B_(), Ag(), nv(), P3(), X0();
}));
// src/gateway/app/AppAutomation.tsx
function V3({ label: e, initial: t, renderAction: n }) {
	let [r, i] = _(t ?? "{}"), [a, o] = _(() => Ae()), s = Z3(r);
	return /* @__PURE__ */ R("details", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ L("summary", {
				className: "cursor-pointer text-sm font-medium",
				children: e
			}),
			/* @__PURE__ */ L(Gn, {
				rows: 5,
				"aria-label": e + " JSON",
				spellCheck: !1,
				value: r,
				onChange: (e) => {
					i(e.target.value), o(Ae());
				}
			}),
			s._tag === "Some" ? n(s.value, a, () => o(Ae())) : /* @__PURE__ */ L("p", {
				role: "alert",
				children: "Enter valid JSON."
			})
		]
	});
}
function H3({ workspace: e, app: t, section: n, children: r }) {
	let [i, a] = _([]), o = i.at(-1);
	return /* @__PURE__ */ L(Z0, {
		load: (r) => Z.appSection(e, t, n, r, o),
		children: (e) => {
			let t = e.next;
			return /* @__PURE__ */ R(I, { children: [r(e), (o || t) && /* @__PURE__ */ R("div", {
				className: "flex justify-between",
				children: [/* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					disabled: !o,
					onClick: () => a(i.slice(0, -1)),
					children: "Newer"
				}), /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					disabled: !t,
					onClick: () => {
						t && a([...i, t]);
					},
					children: "Older"
				})]
			})] });
		}
	}, o ?? "");
}
function U3({ workspace: e, app: t, catalog: n, version: r }) {
	let { revision: i, refresh: a, saved: o } = N3();
	return /* @__PURE__ */ R("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ L(Q0, {
				atom: n.workflows,
				children: (n) => n.length ? n.map((n) => /* @__PURE__ */ R("section", {
					className: "space-y-3 rounded-lg border p-4",
					children: [
						/* @__PURE__ */ L("h3", {
							className: "font-medium",
							children: n.name
						}),
						n.description && /* @__PURE__ */ L("p", {
							className: "text-muted-foreground",
							children: n.description
						}),
						/* @__PURE__ */ L(p4, {
							schema: n.inputSchema,
							title: "Inputs",
							subtitle: "What to provide when starting this workflow",
							empty: "No inputs required.",
							copyLabel: "Copy input schema"
						}),
						n.outputSchema && /* @__PURE__ */ L(ev, {
							label: "Output schema",
							value: n.outputSchema
						}),
						/* @__PURE__ */ L(V3, {
							label: "Start workflow",
							renderAction: (i, a, s) => /* @__PURE__ */ L(M3, {
								label: "Run workflow",
								confirm: `Run ${n.name} using the linked accounts?`,
								request: () => Z.startWorkflow(e, t, {
									workflow: n.name,
									version: r,
									input: i,
									key: a
								}),
								done: () => {
									s(), o("Workflow started");
								}
							})
						})
					]
				}, n.name)) : /* @__PURE__ */ L(tv, { children: "No workflows in this version. An app manager can define the steps in the app’s source and deploy a new version." })
			}),
			/* @__PURE__ */ R("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ L("h3", { children: "Recent runs" }), /* @__PURE__ */ L(P, {
					variant: "outline",
					size: "sm",
					onClick: a,
					children: "Refresh"
				})]
			}),
			/* @__PURE__ */ L(H3, {
				workspace: e,
				app: t,
				section: "workflow-runs",
				children: (n) => n.items.length ? n.items.map((n) => /* @__PURE__ */ R("section", {
					className: "space-y-2 rounded-lg border p-4",
					children: [
						/* @__PURE__ */ R("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ L("h3", { children: n.workflow }), X3[n.status] ?? n.status]
						}),
						/* @__PURE__ */ R("p", {
							className: "text-xs text-muted-foreground",
							children: [
								new Date(n.createdAt).toLocaleString(),
								" · ",
								n.id
							]
						}),
						n.output !== void 0 && /* @__PURE__ */ L(ev, {
							label: "Result",
							value: n.output
						}),
						n.error && /* @__PURE__ */ L("p", {
							role: "alert",
							children: n.error
						}),
						n.failure && /* @__PURE__ */ L(ev, {
							label: "Failure details",
							value: n.failure
						}),
						![
							"complete",
							"terminated",
							"errored"
						].includes(n.status) && /* @__PURE__ */ L(M3, {
							label: "Stop run",
							confirm: "Stop this workflow? Changes already made will remain.",
							request: () => Z.stopWorkflow(e, t, n.id),
							done: () => o("Stop requested")
						})
					]
				}, n.id)) : /* @__PURE__ */ L(tv, { children: "No workflow runs." })
			}, i)
		]
	});
}
function W3({ workspace: e, app: t, copy: n, name: r, scope: i, declared: a, saved: o }) {
	let [s, c] = _(n?.approvalMode ?? "automatic"), l = n?.enabled ?? !1;
	return /* @__PURE__ */ R("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			i === "user" && /* @__PURE__ */ R("label", {
				className: "text-xs",
				children: [
					/* @__PURE__ */ L("input", {
						type: "checkbox",
						checked: s === "browser",
						onChange: (e) => c(e.target.checked ? "browser" : "automatic")
					}),
					" ",
					"Review approvals in browser"
				]
			}),
			n && s !== n.approvalMode && /* @__PURE__ */ L(M3, {
				label: "Save approval mode",
				request: () => Z.scheduleAction(e, t, r, {
					id: n.id,
					enabled: l,
					approvalMode: s
				}),
				done: () => o("Approval mode saved")
			}),
			(a || l) && /* @__PURE__ */ L(M3, {
				label: l ? "Pause" : "Enable",
				confirm: l ? "Pause this schedule?" : `Enable ${r} for ${i === "app" ? "the whole app" : "your account"}?`,
				request: () => Z.scheduleAction(e, t, r, l && n ? {
					id: n.id,
					enabled: !1,
					approvalMode: n.approvalMode
				} : {
					scope: i,
					enabled: !0,
					approvalMode: s
				}),
				done: () => o(l ? "Schedule paused" : "Schedule enabled")
			}),
			n && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(M3, {
				label: "Run now",
				disabled: !a || !l || n.activeRun !== null || !!n.reconnectAccount || !!n.accountRequired,
				confirm: "Run this schedule now?",
				request: () => Z.scheduleAction(e, t, r, {
					id: n.id,
					operation: "run"
				}),
				done: () => o("Run requested")
			}), /* @__PURE__ */ L(M3, {
				label: "Remove",
				confirm: "Remove this saved schedule?",
				request: () => Z.scheduleAction(e, t, r, {
					id: n.id,
					operation: "delete"
				}),
				done: () => o("Schedule removed")
			})] })
		]
	});
}
function G3({ workspace: e, app: t, manage: n, revision: r, saved: i }) {
	return /* @__PURE__ */ L("div", {
		className: "space-y-3",
		children: /* @__PURE__ */ L(Z0, {
			load: (n) => Z.appSection(e, t, "schedules", n),
			children: (r) => /* @__PURE__ */ L(Z0, {
				load: (n) => Z.appSection(e, t, "schedules/definitions", n),
				children: (a) => {
					let o = a.map((e) => ({
						name: e.name,
						scope: e.scope ?? "user",
						tool: e.tool,
						timing: e.timing,
						copy: e.settings ?? r.find((t) => t.name === e.name && t.actor === null == (e.scope === "app")),
						declared: !0
					}));
					for (let e of r) o.some((t) => t.copy?.id === e.id) || o.push({
						name: e.name,
						scope: e.actor === null ? "app" : "user",
						tool: "No longer declared",
						timing: e.timing,
						copy: e,
						declared: !1
					});
					return o.length ? o.map(({ name: r, scope: a, copy: o, tool: s, timing: c, declared: l }) => /* @__PURE__ */ R("section", {
						className: "space-y-2 rounded-lg border p-4",
						children: [
							/* @__PURE__ */ R("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ L("h3", { children: r }), o?.enabled ? o.reconnectAccount ? "Reconnect account" : o.accountRequired ? "Account needed" : "Enabled" : "Paused"]
							}),
							/* @__PURE__ */ R("p", {
								className: "text-xs text-muted-foreground",
								children: [
									a === "app" ? "App schedule" : "Your schedule",
									" · ",
									s
								]
							}),
							o?.enabled && o.nextAt && !o.reconnectAccount && !o.accountRequired && /* @__PURE__ */ R("p", { children: ["Next run · ", new Date(o.nextAt).toLocaleString()] }),
							/* @__PURE__ */ L("p", {
								className: "text-sm",
								children: c.kind === "cron" ? `${c.calendar.expression} · ${c.calendar.timezone}` : c.milliseconds % 36e5 == 0 ? `Every ${c.milliseconds / 36e5} h` : `Every ${c.milliseconds / 6e4} min`
							}),
							(a === "user" || n) && /* @__PURE__ */ L(W3, {
								workspace: e,
								app: t,
								name: r,
								scope: a,
								copy: o,
								declared: l,
								saved: i
							})
						]
					}, o?.id ?? r)) : /* @__PURE__ */ L(tv, { children: "No schedules in this version. An app manager can define what runs and when in the app’s source. New schedules start paused after deployment." });
				}
			})
		}, r)
	});
}
function K3({ workspace: e, app: t, manage: n, revision: r, saved: i }) {
	return /* @__PURE__ */ R("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ L(Z0, {
				load: (n) => Z.appSection(e, t, "webhook-definitions", n),
				children: (r) => r.length ? r.map((r) => /* @__PURE__ */ R("section", {
					className: "space-y-2 rounded-lg border p-4",
					children: [
						/* @__PURE__ */ R("h3", { children: [
							r.name,
							" · ",
							r.account
						] }),
						/* @__PURE__ */ L(ev, {
							label: "Configuration schema",
							value: r.configSchema
						}),
						n && /* @__PURE__ */ L(Y3, {
							workspace: e,
							app: t,
							name: r.name,
							saved: i
						})
					]
				}, r.name)) : /* @__PURE__ */ L(tv, { children: "No webhook definitions." })
			}),
			/* @__PURE__ */ L("h3", { children: "Sources" }),
			/* @__PURE__ */ L(Z0, {
				load: (n) => Z.appSection(e, t, "webhook-sources", n),
				children: (r) => r.length ? r.map((r) => /* @__PURE__ */ R("section", {
					className: "space-y-2 rounded-lg border p-4",
					children: [/* @__PURE__ */ R("h3", { children: [
						r.label,
						" · ",
						r.status
					] }), n && /* @__PURE__ */ L(V3, {
						label: "Configure source",
						initial: JSON.stringify(r.config, null, 2),
						renderAction: (n) => Q3(n) ? /* @__PURE__ */ L(M3, {
							label: "Save configuration",
							request: () => Z.configureWebhookSource(e, t, r.account, n),
							done: () => i("Source configured")
						}) : /* @__PURE__ */ L("p", { children: "Enter a JSON object." })
					})]
				}, r.id)) : /* @__PURE__ */ L(tv, { children: "Link a source account to set up a webhook." })
			}),
			/* @__PURE__ */ L("h3", { children: "Subscriptions" }),
			/* @__PURE__ */ L(Z0, {
				load: (n) => Z.appSection(e, t, "webhooks", n),
				children: (r) => r.length ? r.map((r) => /* @__PURE__ */ R("section", {
					className: "space-y-2 rounded-lg border p-4",
					children: [
						/* @__PURE__ */ R("div", {
							className: "flex justify-between",
							children: [r.name, /* @__PURE__ */ L("span", { children: r.status })]
						}),
						/* @__PURE__ */ L("p", {
							className: "text-xs text-muted-foreground",
							children: new Date(r.createdAt).toLocaleString()
						}),
						n && r.status !== "stopped" && /* @__PURE__ */ R("div", {
							className: "flex gap-2",
							children: [r.status === "setup-required" || r.status === "disabled" ? /* @__PURE__ */ L(M3, {
								label: r.status === "disabled" ? "Finish removal in browser" : "Complete setup in browser",
								request: () => Z.webhookSetup(e, t, r.id),
								done: async ({ url: e }) => {
									let t = URL.canParse(e) ? new URL(e) : null;
									if (t?.protocol !== "https:" || t.username || t.password) throw Error("Invalid webhook setup URL.");
									try {
										await k().shell.openExternal(t.href);
									} catch {
										throw Error("Could not open the webhook setup page.");
									}
								}
							}) : r.status !== "active" && /* @__PURE__ */ L(M3, {
								label: "Retry setup",
								request: () => Z.webhookAction(e, t, r.id, "reconcile"),
								done: () => i("Webhook refreshed")
							}), r.status !== "disabled" && r.status !== "stopping" && /* @__PURE__ */ L(M3, {
								label: "Remove",
								confirm: "Remove this webhook subscription?",
								request: () => Z.webhookAction(e, t, r.id, "remove"),
								done: () => i("Removal requested")
							})]
						})
					]
				}, r.id)) : /* @__PURE__ */ L(tv, { children: "No subscriptions." })
			})
		]
	}, r);
}
function q3({ saved: e, workspace: t, app: n, id: r, kind: i }) {
	let [a, o] = _(!1);
	return /* @__PURE__ */ R("div", { children: [/* @__PURE__ */ L(P, {
		size: "xs",
		variant: "ghost",
		"aria-expanded": a,
		onClick: () => o(!a),
		children: a ? "Hide details" : "View details"
	}), a && /* @__PURE__ */ L(Z0, {
		load: (e) => Z.recordDetails(t, n, i, r, e),
		children: (a) => {
			let o = $3(a);
			return /* @__PURE__ */ R("div", {
				className: "space-y-2",
				children: [i === "runs" && o._tag === "Some" && /* @__PURE__ */ L("div", {
					className: "flex gap-2",
					children: e && o.value.actions.map((i) => /* @__PURE__ */ L(M3, {
						label: i === "cancel" ? "Cancel run" : "Run again",
						confirm: i === "cancel" ? "Cancel this run? Completed changes will remain." : "Run again on the current version? Completed steps may repeat.",
						request: () => Z.runAction(t, n, r, i),
						done: (t) => e(t.note)
					}, i))
				}), /* @__PURE__ */ L($0, { text: JSON.stringify(a, null, 2) })]
			});
		}
	})] });
}
function J3({ workspace: e, app: t, manage: n, view: r, revision: i, saved: a }) {
	return /* @__PURE__ */ L("div", {
		className: "space-y-3",
		children: r === "Runs" ? /* @__PURE__ */ L(H3, {
			workspace: e,
			app: t,
			section: "runs",
			children: (r) => r.runs.length ? r.runs.map((r) => /* @__PURE__ */ R("section", {
				className: "space-y-2 rounded-lg border p-3",
				children: [
					/* @__PURE__ */ R("div", {
						className: "flex justify-between",
						children: [r.name, /* @__PURE__ */ L("span", { children: r.status })]
					}),
					/* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: new Date(r.startedAt).toLocaleString()
					}),
					/* @__PURE__ */ L(q3, {
						workspace: e,
						app: t,
						id: r.run,
						kind: "runs",
						saved: n ? a : void 0
					})
				]
			}, r.run)) : /* @__PURE__ */ L(tv, { children: "No runs yet." })
		}, i) : /* @__PURE__ */ L(H3, {
			workspace: e,
			app: t,
			section: "records/calls",
			children: (n) => n.calls.length ? n.calls.map((n) => /* @__PURE__ */ R("section", {
				className: "space-y-2 rounded-lg border p-3",
				children: [
					/* @__PURE__ */ R("div", {
						className: "flex justify-between",
						children: [n.name ?? n.kind, /* @__PURE__ */ L("span", { children: n.outcome })]
					}),
					/* @__PURE__ */ R("p", {
						className: "text-xs text-muted-foreground",
						children: [
							new Date(n.startedAt).toLocaleString(),
							" · ",
							n.durationMs,
							" ms ",
							n.caller
						]
					}),
					n.trace && /* @__PURE__ */ L(q3, {
						workspace: e,
						app: t,
						id: n.trace,
						kind: "records/traces"
					})
				]
			}, n.id)) : /* @__PURE__ */ L(tv, { children: "No calls yet." })
		}, i)
	});
}
function Y3({ workspace: e, app: t, name: n, saved: r }) {
	let [i, a] = _(!1), [o, s] = _("");
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(P, {
		size: "sm",
		variant: "outline",
		onClick: () => a(!i),
		children: i ? "Cancel" : "New subscription"
	}), i && /* @__PURE__ */ L(Z0, {
		load: (n) => Z.appSection(e, t, "webhook-sources", n),
		children: (i) => i.length ? /* @__PURE__ */ R("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ R("select", {
				"aria-label": "Source account",
				className: "rounded border bg-background p-2",
				value: o,
				onChange: (e) => s(e.target.value),
				children: [/* @__PURE__ */ L("option", {
					value: "",
					children: "Choose a source account"
				}), i.map((e) => /* @__PURE__ */ L("option", {
					value: e.account,
					children: e.label
				}, e.id))]
			}), o && /* @__PURE__ */ L(V3, {
				label: "Subscription configuration",
				renderAction: (i, a) => /* @__PURE__ */ L(M3, {
					label: "Create subscription",
					confirm: `Subscribe to ${n} using this account?`,
					request: () => Z.createWebhook(e, t, {
						sourceAccount: o,
						name: n,
						config: i,
						key: a
					}),
					done: () => r("Subscription created")
				})
			}, o)]
		}) : /* @__PURE__ */ L(tv, { children: "Link a source account first." })
	})] });
}
var X3, Z3, Q3, $3, e6 = G((() => {
	B_(), P3(), nv(), S4(), X3 = {
		queued: "Queued",
		running: "Running",
		waiting: "Waiting",
		paused: "Paused",
		waitingForPause: "Pausing",
		complete: "Complete",
		errored: "Failed",
		terminated: "Terminated"
	}, Z3 = V.decodeOption(V.fromJsonString(V.Json)), Q3 = V.is(V.JsonObject), $3 = V.decodeUnknownOption(V.Struct({ actions: V.Array(V.Literals(["cancel", "rerun"])) }));
}));
// src/gateway/app/AppVersions.tsx
function t6({ workspace: e, app: t, version: n }) {
	let [r, i] = _(null);
	return /* @__PURE__ */ L(Z0, {
		load: (r) => Z.appSource(e, t, n, r),
		children: (n) => {
			let a = n.files.find((e) => e.path === r);
			return /* @__PURE__ */ R("section", {
				className: "min-w-0 space-y-3",
				children: [/* @__PURE__ */ R("dl", {
					className: "flex flex-wrap gap-x-8 gap-y-3 text-xs",
					children: [/* @__PURE__ */ R("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ L("dt", {
							className: "text-muted-foreground",
							children: "Deployed"
						}), /* @__PURE__ */ L("dd", { children: new Date(n.createdAt).toLocaleString() })]
					}), /* @__PURE__ */ R("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ L("dt", {
							className: "text-muted-foreground",
							children: "Source"
						}), /* @__PURE__ */ L("dd", { children: n.sourceCommit === null ? "Files" : /* @__PURE__ */ L("code", { children: n.sourceCommit.slice(0, 7) }) })]
					})]
				}), /* @__PURE__ */ L("div", {
					className: "flex h-[max(24rem,50vh)]",
					children: /* @__PURE__ */ L($n, {
						paths: n.files.map((e) => e.path),
						path: a?.path,
						onBrowse: () => i(null),
						onSelect: i,
						label: "Version files",
						children: a ? a.binary ? /* @__PURE__ */ R(tv, { children: [
							"Binary file · ",
							a.size,
							" bytes"
						] }) : a.content === void 0 ? /* @__PURE__ */ L(Z0, {
							load: (r) => Z.appSourceFile(e, t, n.id, a.path, r),
							children: (e) => e.content === void 0 ? /* @__PURE__ */ R(tv, { children: [
								"Preview unavailable · ",
								e.size,
								" bytes"
							] }) : /* @__PURE__ */ L(er, {
								root: "Files",
								file: {
									path: a.path,
									contents: e.content
								}
							})
						}, a.path) : /* @__PURE__ */ L(er, {
							root: "Files",
							file: {
								path: a.path,
								contents: a.content
							}
						}, a.path) : null
					})
				})]
			});
		}
	});
}
function n6({ workspace: e, app: t, active: n, activate: r }) {
	let [i, a] = _(null), [o, s] = _(!1);
	return /* @__PURE__ */ L(Z0, {
		load: (n) => Z.appSection(e, t, "versions", n),
		children: (c) => {
			let l = i ?? n ?? c[0]?.id;
			return l ? /* @__PURE__ */ R("section", {
				"aria-label": "App versions",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ L("nav", {
						"aria-label": "Version history",
						className: "max-h-44 overflow-auto rounded-lg border bg-muted/15 p-2",
						children: c.map((e, t) => /* @__PURE__ */ R("button", {
							type: "button",
							"aria-pressed": e.id === l,
							onClick: () => {
								a(e.id), s(!1);
							},
							className: "block w-full cursor-pointer rounded-md px-3 py-2 text-left hover:bg-muted aria-pressed:bg-muted",
							children: [/* @__PURE__ */ R("span", {
								className: "flex items-center justify-between gap-3 text-sm font-medium",
								children: [
									"Version ",
									c.length - t,
									e.id === n && /* @__PURE__ */ L("span", {
										className: "rounded border px-1.5 py-0.5 text-xs font-normal",
										children: "Active"
									})
								]
							}), /* @__PURE__ */ R("span", {
								className: "mt-1 block text-xs text-muted-foreground",
								children: [
									new Date(e.createdAt).toLocaleString(),
									" · ",
									e.fileCount,
									" files"
								]
							})]
						}, e.id))
					}),
					l !== n && r && (o ? /* @__PURE__ */ R("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ L("p", {
								className: "text-sm",
								children: "Switch this workspace to the selected version?"
							}),
							/* @__PURE__ */ L(P, {
								size: "sm",
								onClick: () => {
									s(!1), r(l);
								},
								children: "Activate"
							}),
							/* @__PURE__ */ L(P, {
								size: "sm",
								variant: "outline",
								onClick: () => s(!1),
								children: "Cancel"
							})
						]
					}) : /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						onClick: () => s(!0),
						children: "Activate version"
					})),
					/* @__PURE__ */ L(t6, {
						workspace: e,
						app: t,
						version: l
					}, l)
				]
			}) : /* @__PURE__ */ L(tv, { children: "No versions yet." });
		}
	});
}
var r6 = G((() => {
	B_(), nv();
}));
// src/gateway/app/GatewayAppDialog.tsx
function i6({ workspace: e, entry: t, audience: n, onAccess: r, onRemove: i, refresh: a }) {
	let { app: o, access: s } = t, [c, l] = _(o.name + " copy"), [u, d] = _(o.name), [f, p] = _(!1), [m, h] = _(null), g = s.canManage && !Fm(o), v = async () => {
		if (!g || f || !u.trim()) return;
		h(null), p(!0);
		let t = await Z.renameApp(e.publicId, o.id, u.trim());
		p(!1), t.ok ? (d(t.data.name), a()) : h(Qh(t.error));
	};
	return /* @__PURE__ */ R("div", {
		className: "w-full space-y-4",
		children: [
			/* @__PURE__ */ R("section", {
				"aria-label": "App name",
				className: "overflow-hidden rounded-lg border",
				children: [/* @__PURE__ */ R("div", {
					className: "flex flex-wrap items-end justify-between gap-3 p-4",
					children: [/* @__PURE__ */ R("div", {
						className: "min-w-0 flex-1 basis-48",
						children: [/* @__PURE__ */ L("h3", {
							className: "mb-2 text-sm font-medium",
							children: "App name"
						}), g ? /* @__PURE__ */ L(B, {
							"aria-label": "App name",
							value: u,
							disabled: f,
							maxLength: 120,
							onChange: (e) => d(e.target.value)
						}) : /* @__PURE__ */ L("p", {
							className: "break-words text-sm text-muted-foreground",
							children: o.name
						})]
					}), g && /* @__PURE__ */ L(P, {
						size: "sm",
						disabled: f || !u.trim() || u.trim() === o.name,
						onClick: () => void v(),
						children: f ? "Saving…" : "Rename"
					})]
				}), m && /* @__PURE__ */ L("p", {
					role: "alert",
					className: "px-4 pb-3 text-destructive",
					children: m
				})]
			}),
			/* @__PURE__ */ R("section", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4",
				children: [/* @__PURE__ */ R("div", { children: [/* @__PURE__ */ L("h3", {
					className: "font-medium",
					children: "Workspace access"
				}), /* @__PURE__ */ L("p", {
					className: "text-muted-foreground",
					children: n
				})] }), s.canManage && /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					onClick: r,
					children: "Manage access"
				})]
			}),
			g && /* @__PURE__ */ R("section", {
				className: "space-y-2 rounded-lg border p-4",
				children: [/* @__PURE__ */ L("h3", { children: "Independent copy" }), /* @__PURE__ */ R("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ L(B, {
						"aria-label": "Copy name",
						maxLength: 120,
						value: c,
						onChange: (e) => l(e.target.value)
					}), /* @__PURE__ */ L(M3, {
						label: "Copy app",
						disabled: !c.trim(),
						request: () => Z.copyApp(e.publicId, o.id, c.trim()),
						done: (e) => {
							a(), U.add({
								type: "success",
								title: `Created ${e.name}`
							});
						}
					})]
				})]
			}),
			o.copiedFrom && !Fm(o) && /* @__PURE__ */ R("section", {
				"aria-label": "Copied from",
				className: "rounded-lg border p-4",
				children: [
					/* @__PURE__ */ L("h3", {
						className: "text-sm font-medium",
						children: "Copied from"
					}),
					/* @__PURE__ */ L(dy, { origin: o.copiedFrom }),
					/* @__PURE__ */ L("p", {
						className: "mt-3 text-xs text-muted-foreground",
						children: "This app is an independent copy. Changes to the original do not update it."
					})
				]
			}),
			g && /* @__PURE__ */ L(P, {
				size: "sm",
				variant: "destructive-outline",
				onClick: i,
				children: "Uninstall app"
			})
		]
	});
}
function a6(e) {
	let { workspace: t, entry: n, onClose: r, catalogIcons: i, accounts: a, accountEditor: o, personalEditor: s, description: c, audience: l, onActivate: u, activating: d } = e, { app: f, access: p } = n, [m, h] = _(e.initialSection), [v, y] = _(), b = N3(), [x, S] = _(!1), [C, w] = _(), T = xr((e) => e.wordWrap), [E, D] = _(), O = E ?? T, k = g(null), j = async () => k.current?.canLeave() ?? !0, M = async (e) => {
		(e !== m || e !== "Source") && await j() && (w(void 0), y(void 0), h(e));
	}, N = {
		workspace: t.publicId,
		app: f.id
	}, ee = f.hostDeployment !== void 0, te = f.hostDeployment ?? f.activeVersion, [ne] = _(() => E3(t.publicId, f.id, te)), [re, F] = _(0), I = (t) => {
		w({ initialPath: t }), F((e) => e + 1), e.refresh();
	}, ie = Fm(f), ae = p.canManage && !ie, oe = vg(n, a), se = gg(f), z = a.filter((e) => n.linkedAccounts.includes(e.account.id)), ce = [...n.appLinks.map((e) => e.label || e.provider), ...z.map((e) => e.account.label || e.provider.definition.name)], le = ce.length ? ce.join(", ") : bg(f).length ? "No accounts linked" : "No account needed", ue = _g(n, a), de = ue.length ? /* @__PURE__ */ R("div", {
		className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3",
		children: [/* @__PURE__ */ R("p", { children: ["Account needed · ", ue.map((e) => e.providerName).join(", ")] }), /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			onClick: () => M("Accounts"),
			children: "Review accounts"
		})]
	}) : null, fe = Object.keys(o6).filter((e) => e === "Runs" || e === "Calls" ? ee && p.canUse : (ee || ie) && (e === "Workflows" || e === "Schedules" || e === "Webhooks") ? !1 : e === "Overview" || e === "Settings" ? !0 : e === "Source" ? ae : e === "Versions" ? p.canManage : e === "Accounts" && p.canManage || p.canUse), pe = fe.includes(m) ? m : "Overview", me = Ig([n]).filter((e) => {
		if (!(e.scope === "app" ? o : s)) return !1;
		let t = bg(f).filter((t) => t.scope === e.scope);
		return t.find((t) => t.requirement === e.requirement)?.cardinality === "one" ? e.scope === "app" ? !n.appLinks.some((t) => t.requirement === e.requirement) : z.filter((t) => t.account.provider === e.providerId).length < t.filter((t) => t.providerId === e.providerId).length : !0;
	});
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			e || j().then((e) => {
				e && r();
			});
		},
		children: /* @__PURE__ */ L(Xe, { children: /* @__PURE__ */ R("div", {
			className: "flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row",
			children: [/* @__PURE__ */ L(_y, {
				beforeLeaveWorkspace: j,
				onClose: r,
				busy: d,
				name: "App",
				children: /* @__PURE__ */ L("nav", {
					"aria-label": "App sections",
					className: "flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap",
					children: fe.map((e) => {
						let t = o6[e];
						return /* @__PURE__ */ L(A, {
							active: pe === e,
							label: e,
							icon: /* @__PURE__ */ L(t, {}),
							onSelect: () => M(e)
						}, e);
					})
				})
			}), /* @__PURE__ */ R("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ L(vy, {
						kind: "App",
						picker: /* @__PURE__ */ L(yy, {
							kind: "app",
							items: e.apps.map(({ app: e }) => e).sort((e, t) => e.name.localeCompare(t.name)),
							current: f,
							renderIcon: (e) => /* @__PURE__ */ L(hv, {
								source: Lm(e, i),
								size: "sm"
							}),
							disabled: d,
							onSelect: async (t) => {
								await j() && e.onSwitch(t.id, pe);
							}
						}),
						section: pe,
						actions: (() => {
							let e = (e) => /* @__PURE__ */ R(P, {
								size: "sm",
								variant: "outline",
								onClick: () => {
									w(e), y(void 0), h("Source");
								},
								children: [/* @__PURE__ */ L(ca, { "aria-hidden": !0 }), "Edit in source"]
							});
							switch (pe) {
								case "Accounts": return me.length > 0 && /* @__PURE__ */ R(P, {
									size: "sm",
									variant: "outline",
									onClick: () => S(!0),
									children: [/* @__PURE__ */ L(no, { "aria-hidden": !0 }), "Connect new account"]
								});
								case "Skills": {
									if (!ae || !te) return null;
									if (!v) return /* @__PURE__ */ R(P, {
										size: "sm",
										variant: "outline",
										onClick: () => {
											w({ newSkill: !0 }), h("Source");
										},
										children: [/* @__PURE__ */ L(no, { "aria-hidden": !0 }), "Add skill"]
									});
									let t = v.file ?? "SKILL.md";
									return A3(t) && e({ initialPath: `skills/${v.name}/${t}` });
								}
								case "Workflows": return ae && e();
								case "Schedules":
								case "Webhooks":
								case "Runs":
								case "Calls": return te && /* @__PURE__ */ R("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ L(P, {
										size: "sm",
										variant: "outline",
										onClick: b.refresh,
										children: "Refresh"
									}), pe === "Schedules" && ae && e()]
								});
								default: return null;
							}
						})(),
						detail: pe === "Skills" && v ? {
							name: v.name,
							onBack: () => y(void 0)
						} : void 0
					}),
					/* @__PURE__ */ L("div", {
						className: pe === "Tools" ? "flex min-h-0 flex-1 flex-col overflow-hidden" : pe === "Source" ? "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-4 md:px-6" : "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
						children: (() => {
							switch (pe) {
								case "Overview": return /* @__PURE__ */ R("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ R("div", {
											className: "flex items-center gap-2",
											children: [oe && /* @__PURE__ */ L(Ke, {
												variant: "warning",
												children: oe
											}), /* @__PURE__ */ L("span", {
												className: "text-xs text-muted-foreground",
												children: l
											})]
										}),
										c && /* @__PURE__ */ L("p", {
											className: "wrap-anywhere text-muted-foreground",
											children: c
										}),
										de,
										!te && /* @__PURE__ */ L(tv, { children: "No active version." }),
										p.canManage && se && /* @__PURE__ */ L(P, {
											disabled: d,
											onClick: () => u(se),
											children: "Activate app"
										}),
										/* @__PURE__ */ L("div", {
											className: "grid grid-cols-1 items-start gap-3 sm:grid-cols-2",
											children: [
												"Accounts",
												"Tools",
												"Skills",
												"Workflows"
											].filter((e) => fe.includes(e) && (te || e === "Accounts")).map((e) => {
												let t = o6[e];
												return /* @__PURE__ */ R("section", {
													"aria-label": `App ${e} preview`,
													className: "flex h-52 min-w-0 flex-col overflow-hidden rounded-lg border bg-background p-4",
													children: [/* @__PURE__ */ R("button", {
														type: "button",
														onClick: () => M(e),
														className: "mb-1 flex min-h-9 shrink-0 cursor-pointer items-center gap-2 border-b pb-3 text-sm font-medium hover:text-info",
														children: [
															/* @__PURE__ */ L(t, {
																"aria-hidden": !0,
																className: "size-4"
															}),
															e,
															/* @__PURE__ */ L(qi, {
																className: "ms-auto size-4",
																"aria-hidden": !0
															})
														]
													}), /* @__PURE__ */ L("div", {
														className: "min-h-0 flex-1 overflow-auto",
														children: e === "Accounts" ? /* @__PURE__ */ L("p", {
															className: "pt-2 text-sm wrap-anywhere",
															children: le
														}) : e === "Tools" ? /* @__PURE__ */ L(Q0, {
															atom: ne.tools,
															children: (e) => /* @__PURE__ */ L(D3, { items: e.items })
														}) : e === "Skills" ? /* @__PURE__ */ L(Q0, {
															atom: ne.skills,
															children: (e) => /* @__PURE__ */ L(D3, { items: e.skills })
														}) : /* @__PURE__ */ L(Q0, {
															atom: ne.workflows,
															children: (e) => e.length ? /* @__PURE__ */ L(D3, { items: e }) : /* @__PURE__ */ L("p", {
																className: "pt-2 text-xs text-muted-foreground",
																children: "No workflows defined in this version’s source."
															})
														})
													})]
												}, e);
											})
										})
									]
								});
								case "Settings": return /* @__PURE__ */ L(i6, { ...e });
								case "Accounts": return /* @__PURE__ */ R("div", {
									className: "space-y-4",
									children: [
										s,
										!o && !s && /* @__PURE__ */ L(tv, { children: le }),
										!o && s && n.appLinks.length > 0 && /* @__PURE__ */ R("p", { children: [
											"Shared accounts ·",
											" ",
											n.appLinks.map((e) => e.label || e.provider).join(", ")
										] }),
										o
									]
								});
								case "Source": return /* @__PURE__ */ L(R3, {
									appName: f.name,
									workspaceName: t.name,
									active: te,
									origin: f.copiedFrom,
									...N,
									...C,
									guard: k,
									wordWrap: O,
									toggleWrap: () => D(!O),
									refresh: I
								}, re);
								case "Versions": return /* @__PURE__ */ L(n6, {
									...N,
									active: te,
									activate: d || ie ? void 0 : u
								});
								default: if (!te) return /* @__PURE__ */ L(tv, { children: "No active version." });
							}
							switch (pe) {
								case "Tools": return de || /* @__PURE__ */ L(Q0, {
									atom: ne.tools,
									pending: /* @__PURE__ */ L(o3, {}),
									children: (e) => {
										if (e.version !== te) return /* @__PURE__ */ L(tv, { children: "The active version changed. Reopen this app to refresh its tools." });
										let t = new Map([...n.appLinks.map((e) => [e.account, e.label || e.provider]), ...z.map(({ account: e, provider: t }) => [e.id, e.label || t.definition.name])]), r = new Set([...Object.values(e.accounts.app), ...Object.values(e.accounts.user ?? {})].flat());
										return /* @__PURE__ */ L(w3, {
											...N,
											catalog: e,
											accounts: Array.from(r, (e) => t.get(e) ?? e)
										}, e.version);
									}
								});
								case "Skills": return /* @__PURE__ */ L(O3, {
									...N,
									catalog: ne,
									selected: v?.name,
									file: v?.file,
									onSelect: (e, t) => y({
										name: e,
										file: t
									})
								});
								case "Workflows": return /* @__PURE__ */ L(U3, {
									version: te,
									...N,
									catalog: ne
								});
								case "Schedules": return /* @__PURE__ */ L(G3, {
									manage: ae,
									...N,
									revision: b.revision,
									saved: b.saved
								});
								case "Webhooks": return /* @__PURE__ */ L(K3, {
									manage: ae,
									...N,
									revision: b.revision,
									saved: b.saved
								});
								case "Runs":
								case "Calls": return /* @__PURE__ */ L(J3, {
									...N,
									manage: ae,
									view: pe,
									revision: b.revision,
									saved: b.saved
								});
							}
						})()
					}, v ? `skill:${v.name}` : pe),
					x && /* @__PURE__ */ L(Cv, {
						workspacePublicId: t.publicId,
						targets: me,
						blockedTargets: [],
						onOpenChange: S,
						onConnected: e.refresh
					})
				]
			})]
		}) })
	});
}
var o6, s6 = G((() => {
	gy(), J(), xy(), B_(), Ag(), _v(), Vm(), Tv(), qg(), T3(), C3(), j3(), P3(), B3(), e6(), r6(), nv(), o6 = {
		Overview: Ma,
		Accounts: Ea,
		Tools: rs,
		Skills: Ei,
		Runs: es,
		Calls: ca,
		Workflows: es,
		Schedules: Fi,
		Webhooks: Zo,
		Source: ca,
		Versions: qa,
		Settings: wo
	};
}));
// src/gateway/GatewayAppsTab.tsx
function c6({ text: e, className: t }) {
	return /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
		render: /* @__PURE__ */ L("span", {
			className: t,
			tabIndex: 0
		}),
		children: e
	}), /* @__PURE__ */ L(et, { children: e })] });
}
function l6({ shared: e, personal: t, onOpen: n }) {
	let r = e.length + t.length, i = r === 1 ? "account" : "accounts";
	return /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ R(tt, {
		render: /* @__PURE__ */ L("button", {
			type: "button",
			"aria-label": `${r} linked ${i}`,
			className: "relative cursor-pointer rounded-sm tabular-nums hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
			onClick: n
		}),
		children: [r, /* @__PURE__ */ R("span", {
			className: "@min-[42rem]/gateway:hidden",
			children: [" ", i]
		})]
	}), /* @__PURE__ */ R(et, { children: [
		r === 0 && "No accounts linked",
		e.length > 0 && /* @__PURE__ */ R("p", { children: ["Shared: ", e.map(Ng).join(", ")] }),
		t.length > 0 && /* @__PURE__ */ R("p", { children: ["Yours: ", t.map(Ng).join(", ")] })
	] })] });
}
function u6(e) {
	switch (e.state) {
		case "saved": return {
			label: "Saved",
			variant: "success"
		};
		case "reconnect": return {
			label: "Reconnect needed",
			variant: "warning"
		};
		case "unavailable": return {
			label: "Unavailable",
			variant: "outline"
		};
	}
}
async function d6(e, t, n, r) {
	let i = bg(t.app).filter((e) => e.scope === n), [a, o] = await Promise.all([Z.listAppAccountLinks(e, t.app.id, n, { signal: r }), Promise.all(i.map(async (i) => {
		let a = await Z.getAppAccountRequirement(e, t.app.id, n, i.requirement, { signal: r });
		return [i.requirement, a];
	}))]);
	if (r.aborted) return null;
	if (!a.ok) return {
		loading: !1,
		links: [],
		requirementsByName: /* @__PURE__ */ new Map(),
		error: Qh(a.error)
	};
	let s = /* @__PURE__ */ new Map();
	for (let [e, t] of o) {
		if (!t.ok) return {
			loading: !1,
			links: [],
			requirementsByName: /* @__PURE__ */ new Map(),
			error: Qh(t.error)
		};
		s.set(e, t.data);
	}
	return {
		loading: !1,
		links: a.data,
		requirementsByName: s,
		error: null
	};
}
function f6({ scope: e, workspacePublicId: t, entry: n, onChanged: r }) {
	let [i, a] = _(), o = Ig([n]).filter((t) => t.scope === e), [s, c] = _(null), [l, u] = _({
		loading: !0,
		links: [],
		requirementsByName: /* @__PURE__ */ new Map(),
		error: null
	}), [f, p] = _(0), [m, h] = _(null), [g, v] = _(null), [y, b] = _({}), x = () => {
		u((e) => ({
			...e,
			loading: !0,
			error: null
		})), p((e) => e + 1);
	};
	d(() => {
		if (f < 0) return;
		let r = new AbortController();
		return d6(t, n, e, r.signal).then((e) => {
			e !== null && u(e);
		}), () => {
			r.abort();
		};
	}, [
		t,
		n,
		e,
		f
	]);
	let S = async (i, a) => {
		if (!a || m !== null) return;
		h(`link:${i}:${a}`), v(null);
		let o = await Z.linkAppAccount(t, n.app.id, e, i, a);
		if (h(null), !o.ok) {
			let e = Qh(o.error);
			v(e), U.add({
				type: "error",
				title: "Could not bind account",
				description: e
			});
		} else b((e) => ({
			...e,
			[i]: ""
		})), U.add({
			type: "success",
			title: `Bound ${o.data.account.label || "account"} to ${n.app.name}`
		}), x(), r();
	}, C = async (i, a, o) => {
		if (m !== null) return;
		h(`unlink:${i}:${a}`), v(null);
		let s = await Z.unlinkAppAccount(t, n.app.id, e, i, a);
		if (h(null), !s.ok) {
			let e = Qh(s.error);
			v(e), U.add({
				type: "error",
				title: "Could not unlink account",
				description: e
			});
		} else U.add({
			type: "success",
			title: `Unlinked ${o} from ${n.app.name}`
		}), x(), r();
	}, w = bg(n.app).filter((t) => t.scope === e), T = new Set(w.map((e) => e.requirement)), E = l.links.filter((e) => !T.has(e.requirement));
	return /* @__PURE__ */ R("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ L("p", {
				className: "text-sm text-muted-foreground",
				children: e === "app" ? "Shared accounts are used by everyone who runs this app." : "Personal accounts are used when you run this app."
			}),
			g ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-xs text-destructive",
				children: g
			}) : null,
			i && /* @__PURE__ */ L(Cv, {
				replace: i.replace,
				workspacePublicId: t,
				targets: [i.target],
				blockedTargets: [],
				onOpenChange: (e) => {
					e || a(void 0);
				},
				onConnected: () => {
					x(), r();
				}
			}),
			s && /* @__PURE__ */ L(iv, {
				workspace: t,
				accountId: s,
				onClose: () => c(null),
				onSaved: () => {
					x(), r();
				}
			}),
			l.loading ? /* @__PURE__ */ L(Y0, { label: "Loading bound accounts" }) : l.error ? /* @__PURE__ */ R("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ L("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: l.error
				}), /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					onClick: x,
					children: "Retry"
				})]
			}) : w.length === 0 && E.length === 0 ? /* @__PURE__ */ L("p", {
				className: "text-sm text-muted-foreground",
				children: "No accounts needed."
			}) : /* @__PURE__ */ R("div", {
				className: "space-y-4",
				children: [w.map((t) => {
					let n = l.requirementsByName.get(t.requirement), r = l.links.filter((e) => e.requirement === t.requirement), i = n?.accounts.filter(({ account: e }) => e.provider === t.providerId) ?? [], s = i.filter((e) => !e.linked), u = r.find(({ account: e }) => e.provider === t.providerId), d = m !== null, f = o.find((e) => e.requirement === t.requirement);
					return /* @__PURE__ */ R("div", {
						className: "space-y-2.5 rounded-lg border border-border p-3",
						children: [
							/* @__PURE__ */ R("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ R("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ L("span", {
										className: "text-sm font-medium text-foreground",
										children: t.providerName
									}), !Kg(t.requirement, t.providerName) && /* @__PURE__ */ L(Ke, {
										variant: "outline",
										size: "sm",
										children: t.requirement
									})]
								}), t.cardinality === "one" && /* @__PURE__ */ L("span", {
									className: "text-xs text-muted-foreground",
									children: "Single account"
								})]
							}),
							r.length > 0 ? /* @__PURE__ */ L("div", {
								className: "space-y-1.5",
								children: r.map((e) => {
									let n = e.account.provider !== t.providerId, r = n ? {
										label: "Outdated, connect again",
										variant: "warning"
									} : u6(e.signIn), i = e.account.label || (n ? e.account.provider : t.providerName), o = m === `unlink:${t.requirement}:${e.account.id}`;
									return /* @__PURE__ */ R("div", {
										className: "flex items-center justify-between gap-2 rounded-md bg-muted/40 px-2.5 py-1.5",
										children: [
											/* @__PURE__ */ R("div", {
												className: "flex min-w-0 flex-wrap items-center gap-1.5",
												children: [/* @__PURE__ */ L("button", {
													type: "button",
													className: "truncate cursor-pointer text-xs font-medium text-foreground hover:underline",
													disabled: m !== null,
													onClick: () => c(e.account.id),
													children: i
												}), /* @__PURE__ */ L(Ke, {
													variant: r.variant,
													size: "sm",
													children: r.label
												})]
											}),
											f && /* @__PURE__ */ L(P, {
												className: "ms-auto",
												size: "xs",
												variant: "outline",
												disabled: d,
												onClick: () => a(n ? { target: f } : {
													target: f,
													replace: e.account
												}),
												children: n ? "Connect new account" : "Reconnect"
											}),
											/* @__PURE__ */ L(P, {
												size: "xs",
												variant: "ghost-muted",
												disabled: d,
												onClick: () => void C(t.requirement, e.account.id, i),
												children: o ? "Unlinking…" : "Unlink"
											})
										]
									}, e.account.id);
								})
							}) : /* @__PURE__ */ L("p", {
								className: "text-xs text-muted-foreground",
								children: "No account bound yet."
							}),
							t.cardinality === "one" ? i.length > 0 ? /* @__PURE__ */ R("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ L(Oe, {
									htmlFor: `bind-single-${e}-${t.requirement}`,
									children: u ? "Switch account" : "Link account"
								}), /* @__PURE__ */ R(ln, {
									value: u?.account.id ?? "",
									disabled: d,
									onValueChange: (e) => {
										typeof e == "string" && e.length > 0 && e !== u?.account.id && S(t.requirement, e);
									},
									children: [/* @__PURE__ */ L(mn, {
										id: `bind-single-${e}-${t.requirement}`,
										size: "sm",
										children: /* @__PURE__ */ L(hn, {
											placeholder: `Choose a ${t.providerName} account`,
											children: u ? u.account.label || t.providerName : void 0
										})
									}), /* @__PURE__ */ L(pn, { children: i.map((e) => /* @__PURE__ */ L(fn, {
										value: e.account.id,
										children: e.account.label || t.providerName
									}, e.account.id)) })]
								})]
							}) : /* @__PURE__ */ R("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"No eligible ",
									t.providerName,
									" accounts available. Connect one in the Accounts tab first."
								]
							}) : s.length > 0 ? /* @__PURE__ */ R("div", {
								className: "flex items-end gap-2",
								children: [/* @__PURE__ */ R("div", {
									className: "min-w-0 flex-1 space-y-1",
									children: [/* @__PURE__ */ L(Oe, {
										htmlFor: `bind-many-${e}-${t.requirement}`,
										children: "Add account"
									}), /* @__PURE__ */ R(ln, {
										value: y[t.requirement] ?? "",
										disabled: d,
										onValueChange: (e) => {
											typeof e == "string" && b((n) => ({
												...n,
												[t.requirement]: e
											}));
										},
										children: [/* @__PURE__ */ L(mn, {
											id: `bind-many-${e}-${t.requirement}`,
											size: "sm",
											children: /* @__PURE__ */ L(hn, { placeholder: `Choose a ${t.providerName} account` })
										}), /* @__PURE__ */ L(pn, { children: s.map((e) => /* @__PURE__ */ L(fn, {
											value: e.account.id,
											children: e.account.label || t.providerName
										}, e.account.id)) })]
									})]
								}), /* @__PURE__ */ L(P, {
									size: "sm",
									variant: "outline",
									disabled: d || !(y[t.requirement] ?? ""),
									onClick: () => void S(t.requirement, y[t.requirement] ?? ""),
									children: "Link"
								})]
							}) : i.length === 0 ? /* @__PURE__ */ R("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"No eligible ",
									t.providerName,
									" accounts available. Connect one in Settings → Tools → Accounts first."
								]
							}) : null
						]
					}, t.requirement);
				}), E.length > 0 ? /* @__PURE__ */ R("div", {
					className: "space-y-2 rounded-lg border border-border p-3",
					children: [/* @__PURE__ */ L("span", {
						className: "text-xs font-medium text-muted-foreground",
						children: "Other bound accounts"
					}), E.map((e) => {
						let t = e.account.label || e.account.provider, n = m === `unlink:${e.requirement}:${e.account.id}`;
						return /* @__PURE__ */ R("div", {
							className: "flex items-center justify-between gap-2 rounded-md bg-muted/40 px-2.5 py-1.5",
							children: [/* @__PURE__ */ R("button", {
								type: "button",
								className: "truncate cursor-pointer text-xs font-medium text-foreground hover:underline",
								disabled: m !== null,
								onClick: () => c(e.account.id),
								children: [
									t,
									" · ",
									e.requirement
								]
							}), /* @__PURE__ */ L(P, {
								size: "xs",
								variant: "ghost-muted",
								disabled: m !== null,
								onClick: () => void C(e.requirement, e.account.id, t),
								children: n ? "Unlinking…" : "Unlink"
							})]
						}, `${e.requirement}:${e.account.id}`);
					})]
				}) : null]
			})
		]
	});
}
function p6({ groups: e, groupsState: t, seesAllGroups: n, selected: r, review: i, accessLossWarning: a, error: o, saving: s, unchanged: c, onToggle: l, onRemoveUnavailable: u, onSave: d, onCancel: f }) {
	let p = i.unavailable.length, m = i.hidden.length;
	return /* @__PURE__ */ R("div", {
		className: "mt-3 space-y-2",
		children: [
			t === "loading" ? /* @__PURE__ */ L(Y0, { label: "Loading groups" }) : t === "error" ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-xs text-destructive",
				children: "Could not load groups. Refresh apps and try again."
			}) : e.length === 0 ? n ? /* @__PURE__ */ L("p", {
				className: "text-xs text-muted-foreground",
				children: "This workspace has no groups yet."
			}) : /* @__PURE__ */ L("p", {
				className: "text-xs text-muted-foreground",
				children: "Ask a workspace owner or admin to add you to a group."
			}) : /* @__PURE__ */ R("fieldset", {
				className: "min-w-0 space-y-1",
				disabled: s,
				children: [/* @__PURE__ */ L("legend", {
					className: "sr-only",
					children: "Groups that can use this app"
				}), e.map((e) => /* @__PURE__ */ R("label", {
					className: "flex cursor-pointer items-center gap-2 text-sm",
					children: [/* @__PURE__ */ L(En, {
						checked: r.includes(e.id),
						onCheckedChange: (t) => l(e.id, t === !0)
					}), /* @__PURE__ */ L("span", {
						className: "min-w-0 truncate",
						children: e.name
					})]
				}, e.id))]
			}),
			t === "ready" && p > 0 ? /* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ L("p", {
					className: "text-xs text-warning-foreground",
					children: p === 1 ? "1 selected group no longer exists or you are no longer in it." : `${p} selected groups no longer exist or you are no longer in them.`
				}), /* @__PURE__ */ L(P, {
					size: "xs",
					variant: "outline",
					disabled: s,
					onClick: u,
					children: "Remove from selection"
				})]
			}) : null,
			t === "ready" && m > 0 ? /* @__PURE__ */ R("p", {
				className: "text-xs text-muted-foreground",
				children: [m === 1 ? "This app is also shared with 1 group you are not in, " : `This app is also shared with ${m} groups you are not in, `, "so only a workspace owner or admin can change its groups."]
			}) : null,
			t === "ready" && a ? /* @__PURE__ */ L("p", {
				className: "text-xs text-warning-foreground",
				children: a
			}) : null,
			o ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-xs text-destructive",
				children: o
			}) : null,
			/* @__PURE__ */ R("div", {
				className: "flex items-center gap-2",
				children: [m === 0 ? /* @__PURE__ */ L(P, {
					size: "sm",
					disabled: s || c || t !== "ready" || r.length === 0 || p > 0,
					onClick: d,
					children: s ? "Saving…" : "Save groups"
				}) : null, /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "ghost-muted",
					disabled: s,
					onClick: f,
					children: m === 0 ? "Cancel" : "Close"
				})]
			})
		]
	});
}
function m6({ workspace: e }) {
	let { session: t } = gm(), n = t.user?.id ?? null, r = X_(e.publicId, J_().gatewayDirectoryAtom(e.publicId)), [i, a] = _(/* @__PURE__ */ new Map()), [o, s] = _(!1), [c, l] = _(!1), [u, d] = _(!1), f = me({ select: (e) => e.state.fideOpenApp }), [p, m] = _(f?.workspace === e.publicId ? {
		...f,
		section: "Tools"
	} : null), [h, g] = _(null), [v, y] = _("private"), [b, x] = _(null), S = X_(e.publicId, J_().gatewayGroupsAtom(e.publicId)), [C, w] = _(null), [T, E] = _(null), [D, O] = _(null), [k, A] = _(!1), [j, M] = _(null), N = r.refresh, ee = S.data?.groups ?? [], te = S.data?.members ?? [], ne = S.data === null ? S.error === null ? "loading" : "error" : "ready", re = S.data?.canManage ?? !1, F = (e, t) => {
		U.add({
			type: "error",
			title: `Could not update access for ${e.app.name}`,
			description: t
		});
	}, I = async (t, r, i) => {
		let o = await Z.updateAppAccess(e.publicId, t.app.id, {
			audience: r,
			revision: i
		});
		if (!o.ok) {
			let e = hg(o.error);
			return e.refresh && N(), e;
		}
		let s = o.data;
		return a((e) => new Map(e).set(t.app.id, {
			fromRevision: i,
			access: s
		})), N(), U.add({
			type: "success",
			title: `Updated ${t.app.name} access`,
			description: rg(s.audience, ee, {
				creatorUserId: s.creator,
				currentUserId: n,
				members: te
			})
		}), null;
	}, ie = async (t, n, r) => {
		let [i, a] = await Promise.all([Z.getAppAccess(e.publicId, t.app.id), Z.listGroups(e.publicId)]);
		if (!i.ok || !a.ok) return r.message;
		let o = ug(n, i.data, a.data), s = o.message ?? r.message;
		return x((e) => e?.appId === t.app.id ? {
			...o.editor,
			error: s
		} : e), s;
	}, ae = async (e) => {
		let t = b;
		if (t?.appId !== e.app.id || !e.access.canManage || h !== null) return;
		let n = mg(v, t.selected);
		if (!n.ok) {
			x({
				...t,
				error: n.message
			});
			return;
		}
		g(e.app.id), E(null), x({
			...t,
			error: null
		});
		let r = await I(e, n.audience, t.baseRevision);
		if (r === null) {
			g(null), x((t) => t?.appId === e.app.id ? null : t);
			return;
		}
		let i = r.refresh ? await ie(e, t, r) : r.message;
		g(null), x((t) => t?.appId === e.app.id ? {
			...t,
			error: i
		} : t), F(e, i);
	}, oe = async (t, n) => {
		if (!t.access.canManage || C !== null) return;
		w(t.app.id), E(null);
		let r = await Z.activateApp(e.publicId, t.app.id, {
			version: n,
			expectedVersion: t.app.hostDeployment ?? t.app.activeVersion
		});
		if (w(null), !r.ok) {
			let e = Qh(r.error);
			E(e), U.add({
				type: "error",
				title: `Could not activate ${t.app.name}`,
				description: e
			});
		} else U.add({
			type: "success",
			title: `Activated ${t.app.name}`
		}), N();
	}, se = async () => {
		if (!D || k) return;
		A(!0), M(null);
		let t = await Z.removeApp(e.publicId, D.appId);
		if (A(!1), !t.ok) {
			let e = Qh(t.error);
			M(e), U.add({
				type: "error",
				title: "Could not uninstall app",
				description: e
			});
		} else U.add({
			type: "success",
			title: `Uninstalled ${D.name}`
		}), m(null), O(null), M(null), N();
	};
	if (r.loading) return /* @__PURE__ */ L(Ge, {
		title: "Apps",
		children: /* @__PURE__ */ L(Y0, { label: "Loading workspace apps" })
	});
	if (r.error !== null) return /* @__PURE__ */ L(vv, {
		title: "Apps",
		error: r.error,
		onRetry: N,
		unauthenticatedNoun: "workspace apps"
	});
	if (r.data === null) return null;
	let { catalog: z } = r.data, ce = Im(z), le = new Map(z.map((e) => [e.package, e.description.trim()])), ue = {
		...r.data.resources,
		apps: r.data.resources.apps.map((e) => {
			let t = i.get(e.app.id);
			return t?.fromRevision === e.access.revision ? {
				...e,
				access: t.access
			} : e;
		})
	}, de = Tg(ue.apps, n), fe = /* @__PURE__ */ L(Ev, {
		onScratch: () => l(!0),
		onMcpServer: () => d(!0),
		onCatalog: () => s(!0)
	});
	return /* @__PURE__ */ R("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center justify-end gap-2 px-3 sm:px-4",
				children: [/* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
					render: /* @__PURE__ */ L(P, {
						size: "icon-sm",
						variant: "outline",
						"aria-label": r.refreshing ? "Refreshing apps" : "Refresh apps",
						disabled: r.refreshing,
						onClick: N
					}),
					children: /* @__PURE__ */ L(Kn, { refreshing: r.refreshing })
				}), /* @__PURE__ */ L(et, {
					side: "top",
					children: "Refresh apps"
				})] }), fe]
			}),
			T ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "px-3 text-xs text-destructive sm:px-4",
				children: T
			}) : null,
			de.length === 0 ? /* @__PURE__ */ L(Ge, {
				title: "Apps",
				children: /* @__PURE__ */ L(We, {
					title: "No apps yet",
					description: z.length > 0 ? `${z.length} catalog apps are available for ${e.name}.` : `Hosted apps installed in ${e.name} appear here.`,
					control: fe
				})
			}) : de.map(({ title: t, entries: r }) => /* @__PURE__ */ L(Ge, {
				title: t,
				children: /* @__PURE__ */ L(cv, {
					kind: "apps",
					children: r.map((t) => {
						let r = Fm(t.app), i = vg(t, ue.accounts), a = {
							creatorUserId: t.access.creator,
							currentUserId: n,
							members: te
						}, o = rg(t.access.audience, ee, a), s = t.access.canManage, c = s && b?.appId === t.app.id ? b : null, l = t.app.copiedFrom && le.get(t.app.copiedFrom.name) || Sg(t.app), u = t.access.creator && t.access.creator !== n ? $h(t.access.creator, te) : null, d = wg(t, ue.accounts), f = [
							t.access.audience.kind === "groups" ? o : null,
							u ? `Added by ${u}` : null,
							l
						].filter(Boolean).join(" · "), g = h === t.app.id, _ = c !== null && S.data !== null ? lg(c, S.data) : null, w = c !== null && S.data !== null ? ig({
							selectedGroupIds: c.selected,
							groups: S.data.groups,
							members: S.data.members,
							creatorUserId: t.access.creator,
							currentUserId: n,
							baseAudience: c.baseAudience,
							baseCanUse: t.access.canUse
						}) : null, T = C === t.app.id, E = () => {
							y(t.access.audience.kind), x(cg(t.app.id, t.access, ag(t.access.audience)));
						}, D = () => {
							M(null), O({
								appId: t.app.id,
								name: t.app.name
							});
						};
						return /* @__PURE__ */ R("div", {
							className: `${pv} relative isolate hover:bg-accent/50`,
							children: [
								/* @__PURE__ */ L("button", {
									type: "button",
									"aria-label": `Open ${t.app.name}`,
									className: "absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
									onClick: () => m({
										id: t.app.id,
										workspace: e.publicId,
										section: "Overview"
									})
								}),
								/* @__PURE__ */ R("div", {
									className: "flex min-w-0 items-center gap-2",
									children: [
										/* @__PURE__ */ L(hv, {
											source: Lm(t.app, ce),
											size: "sm"
										}),
										/* @__PURE__ */ L(c6, {
											text: t.app.name,
											className: "truncate text-sm font-medium"
										}),
										r && /* @__PURE__ */ L(Ke, {
											variant: "outline",
											size: "sm",
											children: "Built-in"
										}),
										i && /* @__PURE__ */ L(Ke, {
											variant: "warning",
											size: "sm",
											className: "shrink-0",
											children: i
										})
									]
								}),
								/* @__PURE__ */ R("div", {
									className: "min-w-0 @max-[42rem]/gateway:row-start-2",
									children: [f && /* @__PURE__ */ L(c6, {
										text: f,
										className: "block truncate text-xs text-muted-foreground"
									}), s && !t.access.canUse && /* @__PURE__ */ L("p", {
										className: "text-xs text-muted-foreground",
										children: "Can manage, can’t use"
									})]
								}),
								/* @__PURE__ */ L("div", {
									className: "text-xs text-muted-foreground @max-[42rem]/gateway:row-start-3",
									children: d === null ? /* @__PURE__ */ L("span", {
										className: "@max-[42rem]/gateway:hidden",
										children: "Not needed"
									}) : d !== "hidden" && /* @__PURE__ */ L(l6, {
										...d,
										onOpen: () => m({
											id: t.app.id,
											workspace: e.publicId,
											section: "Accounts"
										})
									})
								}),
								/* @__PURE__ */ L(qi, {
									"aria-hidden": !0,
									className: "pointer-events-none size-4 text-muted-foreground @max-[42rem]/gateway:col-start-2 @max-[42rem]/gateway:row-start-1 @max-[42rem]/gateway:row-span-3"
								}),
								p?.id === t.app.id && p.workspace === e.publicId && /* @__PURE__ */ L(a6, {
									workspace: e,
									entry: t,
									accounts: ue.accounts,
									apps: ue.apps,
									catalogIcons: ce,
									initialSection: p.section,
									onSwitch: (t, n) => m({
										id: t,
										section: n,
										workspace: e.publicId
									}),
									description: l,
									audience: o,
									accountEditor: s && (t.appLinks.length > 0 || bg(t.app).some((e) => e.scope === "app")) ? /* @__PURE__ */ L(f6, {
										scope: "app",
										workspacePublicId: e.publicId,
										entry: t,
										onChanged: N
									}) : null,
									personalEditor: t.access.canUse && bg(t.app).some((e) => e.scope === "user") ? /* @__PURE__ */ L(f6, {
										scope: "user",
										workspacePublicId: e.publicId,
										entry: t,
										onChanged: N
									}) : null,
									onClose: () => m(null),
									onAccess: E,
									onRemove: D,
									onActivate: (e) => void oe(t, e),
									activating: T,
									refresh: N
								}, JSON.stringify([
									e.publicId,
									t.app.id,
									t.app.hostDeployment ?? t.app.activeVersion
								])),
								c && /* @__PURE__ */ L(ve, {
									open: !0,
									onOpenChange: (e) => {
										!e && !g && x(null);
									},
									children: /* @__PURE__ */ R(we, {
										className: "max-w-md",
										showCloseButton: !g,
										children: [
											/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ R(Te, { children: ["Manage access to ", t.app.name] }), /* @__PURE__ */ R(be, { children: [
												"Choose who in ",
												e.name,
												" can add this app to their own workspace servers. To assign projects, select a workspace server under MCP servers and open Projects."
											] })] }),
											/* @__PURE__ */ R(Ce, { children: [/* @__PURE__ */ R(ln, {
												value: v,
												disabled: g,
												onValueChange: (e) => {
													let t = typeof e == "string" ? ng(e) : null;
													t && (y(t), x({
														...c,
														error: null
													}));
												},
												children: [/* @__PURE__ */ L(mn, {
													"aria-label": "Who can use this app",
													children: /* @__PURE__ */ L(hn, { children: tg(v, a) })
												}), /* @__PURE__ */ L(pn, { children: Og.map(({ kind: e }) => /* @__PURE__ */ L(fn, {
													value: e,
													children: tg(e, a)
												}, e)) })]
											}), v === "groups" ? /* @__PURE__ */ L(p6, {
												groups: ee,
												groupsState: ne,
												seesAllGroups: re,
												selected: c.selected,
												review: _ ?? {
													unavailable: [],
													hidden: []
												},
												accessLossWarning: w,
												error: c.error,
												saving: g,
												unchanged: c.baseAudience.kind === "groups" && pg(c.selected, c.baseAudience.groups),
												onToggle: (e, t) => x({
													...c,
													selected: fg(c.selected, e, t),
													error: null
												}),
												onRemoveUnavailable: () => {
													let e = new Set(_?.unavailable ?? []);
													x({
														...c,
														selected: c.selected.filter((t) => !e.has(t)),
														error: null
													});
												},
												onSave: () => void ae(t),
												onCancel: () => x(null)
											}) : c.error && /* @__PURE__ */ L("p", {
												role: "alert",
												className: "mt-3 text-xs text-destructive",
												children: c.error
											})] }),
											v !== "groups" && /* @__PURE__ */ R(xe, { children: [/* @__PURE__ */ L(ye, {
												render: /* @__PURE__ */ L(P, {
													variant: "outline",
													disabled: g
												}),
												children: "Cancel"
											}), /* @__PURE__ */ L(P, {
												disabled: g || v === c.baseAudience.kind,
												onClick: () => void ae(t),
												children: g ? "Saving…" : "Save changes"
											})] })
										]
									})
								})
							]
						}, t.app.id);
					})
				})
			}, t)),
			c && /* @__PURE__ */ L(W2, {
				workspace: e,
				close: () => l(!1),
				refresh: N
			}),
			o && /* @__PURE__ */ L(Cy, {
				workspacePublicId: e.publicId,
				catalog: z,
				onClose: () => s(!1),
				onInstalled: N
			}),
			u && /* @__PURE__ */ L(Z2, {
				workspace: e,
				onClose: () => d(!1),
				onImported: (t) => {
					N(), m({
						id: t.id,
						workspace: e.publicId,
						section: "Tools"
					});
				}
			}),
			/* @__PURE__ */ L(Rn, {
				open: D !== null,
				onOpenChange: (e) => {
					!e && !k && (O(null), M(null));
				},
				children: /* @__PURE__ */ R(Un, { children: [
					/* @__PURE__ */ R(Hn, { children: [/* @__PURE__ */ R(Wn, { children: [
						"Uninstall ",
						D?.name,
						"?"
					] }), /* @__PURE__ */ R(Bn, { children: [
						"This removes ",
						D?.name,
						" from ",
						e.name,
						". Any workspace servers using this app will stop working until it is reinstalled."
					] })] }),
					j ? /* @__PURE__ */ L("p", {
						role: "alert",
						className: "px-6 text-xs text-destructive",
						children: j
					}) : null,
					/* @__PURE__ */ R(Vn, { children: [/* @__PURE__ */ L(zn, {
						render: /* @__PURE__ */ L(P, {
							variant: "outline",
							disabled: k
						}),
						children: "Cancel"
					}), /* @__PURE__ */ L(P, {
						variant: "destructive",
						disabled: k,
						onClick: () => void se(),
						children: k ? "Uninstalling…" : "Uninstall"
					})] })
				] })
			})
		]
	});
}
var h6 = G((() => {
	kv(), Ty(), Y2(), Q2(), Tv(), qg(), sv(), X0(), s6(), mv(), r1(), xm(), J(), Ag(), _v(), Vm(), B_(), yv();
}));
// src/gateway/ManageProjects.tsx
function g6(e) {
	let [t, n] = Mv("projectEnvironment", void 0), [r, i] = Mv("projectSearch", ""), [a, o] = _(/* @__PURE__ */ new Map()), s = g(null);
	d(() => () => s.current?.abort(), []);
	let c = g(/* @__PURE__ */ new Map()), l = (e, t) => o((n) => {
		let r = new Map(n);
		return t ? r.set(e, t) : r.delete(e), r;
	}), u = [...a.keys()], f = e && [...a.values()].some((e) => e.selection === "all" && !e.confirmed);
	async function p() {
		let e = new AbortController();
		s.current = e;
		let t = await h2(u, async (t) => {
			let n = c.current.get(t);
			if (!n) throw Error("This environment is unavailable. Reconnect before retrying.");
			await n.save(e.signal);
		});
		return !e.signal.aborted && (s.current = null, o((e) => {
			let n = new Map(e);
			for (let e of u) {
				let r = n.get(e);
				r && t.has(e) ? n.set(e, {
					...r,
					recovering: !1,
					error: t.get(e)
				}) : n.delete(e);
			}
			return n;
		}), U.add(t.size ? {
			type: "error",
			title: t.size === 1 ? "One environment needs attention." : `${t.size} environments need attention.`
		} : {
			type: "success",
			title: "Projects updated",
			timeout: 0,
			data: { dismissAfterVisibleMs: 2e3 }
		}), t.size === 0);
	}
	let m = (e, t) => {
		t ? c.current.set(e, t) : c.current.delete(e);
	}, h = [...a.values()].some((e) => e.recovering), v = u.length > 0 && [...a.values()].every((e) => e.saved && e.error);
	return {
		machine: t,
		setMachine: n,
		filter: r,
		setFilter: i,
		drafts: a,
		hasUnsaved: [...a.values()].some((e) => !e.saved),
		discard: () => o((e) => new Map([...e].filter(([, e]) => e.saved))),
		register: m,
		update: l,
		pending: u,
		unconfirmed: f,
		submit: p,
		recovering: h,
		retry: v,
		retryRemoval: v && [...a.values()].some((e) => e.grantIds?.length)
	};
}
function _6({ changes: e, clients: t, ...n }) {
	let { environments: r } = gr(), { filter: i, drafts: a, register: o, pending: s } = e, c = g(null);
	function l(r, i) {
		if (i && !i.saved && i.selection.length === 0) {
			let a = c2(t, r, n.connection === "full" ? null : n.connection.id);
			e.update(r, {
				...i,
				grantIds: a
			});
		} else e.update(r, i);
	}
	let u = n2(n.workspace.publicId, n.connection === "full" ? null : n.connection.id), { groups: d } = ot(), f = r.some((t) => t.environmentId === e.machine) ? e.machine : void 0, p = wr(i.trim()), m = st(d), h = en(r, Nt), _ = se(y6(jr(r.map((e) => e.environmentId)))), v = r.map((e, t) => {
		let i = e.environmentId, o = e.connection.phase === "connected" ? e.serverConfig : null, s = o ? s2(o.settings, u, n.url) : null, c = a.get(i);
		return {
			env: e,
			id: i,
			config: o,
			current: s,
			draft: c,
			selection: c?.selection ?? s,
			editable: !n.busy && !c?.saved && s !== null && s !== "disabled" && o?.environment.capabilities.projectSettingsOverrides === !0 && h.has(i) && _[t] === !0,
			label: lt(e, r),
			icon: /* @__PURE__ */ L(kr, {
				"aria-hidden": !0,
				kind: Sr(e.serverConfig),
				className: "size-3.5 shrink-0"
			}),
			ids: /* @__PURE__ */ new Set()
		};
	}), y = new Map(v.map((e) => [e.id, e])), b = d.flatMap((e) => e.memberProjects.flatMap((t) => {
		let n = y.get(t.environmentId);
		if (!n || !n.selection || n.selection === "disabled") return [];
		n.ids.add(t.id);
		let r = (m.get(e.displayName) ?? 0) > 1 || e.memberProjects.some((e) => e.environmentId === t.environmentId && e.id !== t.id), i = [t.archivedAt ? "Archived" : "", r ? t.workspaceRoot : ""].filter(Boolean).join(" · ");
		return [{
			target: n,
			id: t.id,
			groupKey: e.projectKey,
			label: e.displayName,
			path: t.workspaceRoot,
			secondary: i,
			icon: /* @__PURE__ */ L(Ee, {
				project: t,
				className: "size-4 shrink-0",
				defer: d.length > 6
			})
		}];
	}));
	for (let e of v) {
		let { selection: t } = e;
		if (!t || t === "disabled" || t === "all") continue;
		let n = e.draft?.before, r = n && n !== "all" ? [...n, ...t] : t;
		for (let t of r) e.ids.has(t) || (e.ids.add(t), b.push({
			target: e,
			id: t,
			groupKey: JSON.stringify([e.id, t]),
			label: t,
			path: "",
			secondary: "",
			icon: /* @__PURE__ */ L(ba, {
				className: "size-4 shrink-0",
				"aria-hidden": !0
			})
		}));
	}
	let x = p2(b.map((e) => ({
		...e,
		environmentId: e.target.id,
		selected: e.target.selection === "all" || e.target.selection !== "disabled" && e.target.selection?.includes(e.id) === !0,
		matches: wr(e.label + " " + e.path).includes(p)
	})), f);
	function S(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let { target: t, id: r } of e) {
			let e = n.get(t);
			e ? e.push(r) : n.set(t, [r]);
		}
		for (let [e, r] of n) {
			let n = e.draft?.before ?? e.current, i = e.selection;
			if (!e.editable || !n || n === "disabled" || !i || i === "disabled") continue;
			let a = m2(i, r, e.ids, t);
			u2(i, a) || l(e.id, x2(n, a));
		}
	}
	function C(t, n) {
		let a = t.filter((e) => e.target.editable), o = a.filter((e) => e.selected).length, s = a.length > 0 && o === a.length, l = /* @__PURE__ */ L(En, {
			"aria-label": n ? `Select all projects in ${n}` : "Select all visible projects",
			disabled: !a.length,
			checked: s,
			indeterminate: o > 0 && !s,
			onCheckedChange: () => S(a, !s)
		});
		return n ? /* @__PURE__ */ R("label", {
			className: "sticky top-0 z-10 flex items-center gap-3 border-y bg-background px-3 py-2 text-xs text-muted-foreground has-enabled:cursor-pointer",
			children: [
				l,
				n,
				" · ",
				t.length
			]
		}) : /* @__PURE__ */ R("div", {
			className: "grid shrink-0 grid-cols-[auto_minmax(0,1fr)_40%] items-center gap-3 overflow-hidden border-b px-3 py-2 [scrollbar-gutter:stable]",
			children: [
				l,
				/* @__PURE__ */ L(B, {
					type: "search",
					size: "sm",
					placeholder: "Search projects…",
					"aria-label": "Search projects",
					value: i,
					onChange: (t) => {
						e.setFilter(t.target.value), c.current?.scrollTo(0, 0);
					}
				}),
				/* @__PURE__ */ L("div", {
					className: "flex min-w-0",
					children: /* @__PURE__ */ L(Cr, {
						groups: d,
						environments: r,
						singleEnvironment: !1,
						value: f ? { machine: f } : {},
						onChange: (t) => {
							e.setMachine(r.find((e) => e.environmentId === t.machine)?.environmentId), c.current?.scrollTo(0, 0);
						}
					})
				})
			]
		});
	}
	function w(e, t) {
		return !e.length && t ? null : /* @__PURE__ */ R("section", { children: [t && C(e, t), /* @__PURE__ */ R("div", {
			className: "divide-y divide-border/60",
			children: [!e.length && /* @__PURE__ */ L("p", {
				className: "p-3 text-sm text-muted-foreground",
				children: p ? "No matching projects" : "No available projects"
			}), e.map((t, n) => {
				let { target: r, id: i, label: a, icon: o, secondary: s, selected: c, groupKey: l } = t, u = l === e[n - 1]?.groupKey;
				return /* @__PURE__ */ R("label", {
					className: "grid grid-cols-[auto_minmax(0,1fr)_40%] items-center gap-3 px-3 py-2.5 hover:bg-accent/50 has-enabled:cursor-pointer",
					children: [
						/* @__PURE__ */ L(En, {
							checked: c,
							disabled: !r.editable,
							onCheckedChange: (e) => S([t], e)
						}),
						/* @__PURE__ */ R("span", {
							className: "flex min-w-0 items-center gap-2",
							children: [u ? /* @__PURE__ */ L("span", { className: "size-4 shrink-0" }) : o, /* @__PURE__ */ R("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ L("span", {
									className: u ? "sr-only" : "block truncate font-medium",
									children: a
								}), s && /* @__PURE__ */ L("span", {
									className: "block break-all text-xs text-muted-foreground",
									children: s
								})]
							})]
						}),
						/* @__PURE__ */ R("span", {
							className: "flex min-w-0 items-center gap-2 text-xs text-muted-foreground",
							children: [r.icon, /* @__PURE__ */ L("span", {
								className: "truncate",
								children: r.label
							})]
						})
					]
				}, JSON.stringify([r.id, i]));
			})]
		})] });
	}
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		className: "max-h-[45%] shrink-0 space-y-2 overflow-y-auto overscroll-contain text-sm empty:hidden",
		children: [v.map(({ env: e, id: t, draft: r, config: i, current: a, label: s, ids: c }) => {
			let d = !f || f === t;
			if (!i || a === null || a === "disabled") {
				let o = a === "disabled" ? "Off · Enable under MCP servers" : i ? "Custom settings · Manage under MCP servers" : e.connection.phase === "connecting" ? "Connecting…" : e.connection.phase === "connected" ? "Settings unavailable" : "Offline";
				return f === t || r || d && i ? /* @__PURE__ */ R("div", {
					className: "flex w-full items-center gap-2 text-xs",
					children: [/* @__PURE__ */ R("span", { children: [
						s,
						" · ",
						o
					] }), r && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("span", {
						role: "status",
						children: r.error ?? "Unsaved changes"
					}), /* @__PURE__ */ L(P, {
						disabled: n.busy,
						size: "sm",
						variant: "ghost",
						onClick: () => l(t, null),
						children: r.saved ? "Dismiss" : "Discard changes"
					})] })]
				}, t) : null;
			}
			return /* @__PURE__ */ L(v6, {
				...n,
				environmentId: t,
				label: s,
				inScope: d,
				ids: c,
				name: u,
				current: a,
				settings: i.settings,
				projectOverrides: i.environment.capabilities.projectSettingsOverrides === !0,
				draft: r,
				update: (e) => l(t, e),
				ref: (e) => o(t, e)
			}, t);
		}), s.filter((e) => !r.some((t) => t.environmentId === e)).map((e) => /* @__PURE__ */ R("div", {
			className: "order-last w-full",
			children: [
				"Environment removed.",
				" ",
				/* @__PURE__ */ L(P, {
					disabled: n.busy,
					onClick: () => l(e, null),
					children: a.get(e)?.saved ? "Dismiss" : "Discard changes"
				})
			]
		}, e))]
	}), /* @__PURE__ */ R("div", {
		className: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border text-sm",
		children: [C(x.visible), /* @__PURE__ */ R("div", {
			ref: c,
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]",
			children: [
				w(x.visible),
				w(x.outsideSearch, "Selected outside search"),
				w(x.otherEnvironments, "Selected in other environments")
			]
		})]
	})] });
}
function v6({ busy: e, workspace: t, connection: n, environmentId: r, current: i, name: a, settings: o, projectOverrides: s, url: c, label: l, inScope: u, ids: d, draft: f, update: m, ref: h }) {
	let { resolve: g, assign: _, canSignIn: v, canWrite: y, signIn: b, stateLabel: x } = C2({
		workspace: t,
		connection: n,
		environmentId: r,
		label: l,
		name: a,
		url: c,
		settings: o,
		projectOverrides: s,
		current: i,
		before: f?.before ?? i
	}), { before: S, selection: C, hasAssignment: w, saved: T, all: E, removing: D, changed: O, blocked: k, confirmAll: A } = g(f, e);
	p(h, () => ({ save: async (t) => {
		if (!f) throw Error("No pending changes.");
		await _(f, {
			update: m,
			signal: t,
			busy: e
		});
	} }));
	let j = f?.error, M = w && x !== "Signed in" && x !== "Checking…", N = S === "all" && !E && !D;
	return !(f ? j || k || !O || N || T : E || u && (M || !s || k)) || e && T ? null : /* @__PURE__ */ R("section", {
		className: "space-y-2 text-xs",
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ L("span", {
						className: "font-medium",
						children: l
					}),
					E && /* @__PURE__ */ L("span", { children: "Applies to all current and future projects." }),
					N && /* @__PURE__ */ L("span", { children: "Future projects won’t get access automatically." }),
					f && !O && !T && !e && !j && /* @__PURE__ */ L("span", { children: "Save to reconnect." }),
					!f && M && /* @__PURE__ */ L("span", { children: x }),
					E && !f && /* @__PURE__ */ L(P, {
						size: "xs",
						variant: "outline",
						disabled: e || !v || !y,
						onClick: () => m(x2(S, s ? [...d] : [])),
						children: s && d.size ? "Limit to current projects" : "Remove access"
					}),
					!f && w && b === "signed-out" && /* @__PURE__ */ L(P, {
						disabled: e || !!k,
						variant: "outline",
						size: "sm",
						onClick: () => m({
							before: S,
							selection: C,
							confirmed: !1,
							saved: !1
						}),
						children: "Reconnect"
					})
				]
			}),
			!s && /* @__PURE__ */ L("p", { children: "This environment doesn’t support per-project access." }),
			A && f && /* @__PURE__ */ R("label", {
				className: "flex cursor-pointer items-start gap-2 rounded-lg border p-3",
				children: [
					/* @__PURE__ */ L(En, {
						checked: f.confirmed,
						disabled: e || T,
						onCheckedChange: (e) => m({
							...f,
							confirmed: e
						})
					}),
					"Give Full access to every current and future project on ",
					l,
					"."
				]
			}),
			!e && k && /* @__PURE__ */ L("p", {
				role: "status",
				children: k
			}),
			!e && j && j !== k && /* @__PURE__ */ R("p", {
				role: "alert",
				className: "text-destructive",
				children: [T && (D ? "Projects removed. " : "Settings saved. "), j]
			}),
			f && !e && (T || j || k) && /* @__PURE__ */ L(P, {
				size: "xs",
				variant: "ghost-muted",
				onClick: () => m(null),
				children: T ? "Dismiss" : "Discard changes"
			})
		]
	});
}
var y6, b6 = G((() => {
	Pv(), J(), b2(), w2(), y6 = Ar("fide-project-sign-in", (e) => Zt.mcpGatewaySignInStart.permissionAtom(e));
}));
// src/gateway/maskSecrets.ts
function x6(e) {
	return T6.reduce((e, t) => e.replace(t, `$1${S6}`), e);
}
var S6, C6, w6, T6, E6 = G((() => {
	S6 = "••••••••", C6 = String.raw`(?!\$\{|•|(?:bearer|basic)\s)[^\s&"']+`, w6 = String.raw`[\w.-]*(?:key|token|secret|password|passwd|auth|credential|cookie)[\w.-]*`, T6 = [
		/(:\/\/)[^\s/@]+(?=@)/g,
		new RegExp(String.raw`(\b(?:bearer|basic)\s+)${C6}`, "gi"),
		new RegExp(String.raw`((?:--header|-H)[\s=]+["']?[\w-]+:\s*)${C6}`, "gi"),
		new RegExp(String.raw`((?:^|[\s?&"'])${w6}\s*[:=]\s*["']?)${C6}`, "gi"),
		new RegExp(String.raw`((?:^|\s)--?${w6}\s+["']?)(?!-)${C6}`, "gi"),
		/()\b(?:sk|pk|rk|gh[a-z]|github_pat|xox[a-z]|ph[a-z])[-_][\w-]{12,}/g,
		/()\b(?=\w*\d)(?=\w*[a-z])\w{24,}/gi
	];
}));
// src/gateway/mcpToolsEndpoint.ts
function D6(e) {
	if (e.includes("${") || !URL.canParse(e)) return !1;
	let { protocol: t, hostname: n, username: r, password: i } = new URL(e);
	return t !== "https:" || r || i ? !1 : !(n.startsWith("[") || /^[\d.]+$/.test(n)) && n.includes(".") && !A6.test(n);
}
function O6(e) {
	if (!e) return null;
	let t;
	if (e.type === "http") t = e.url;
	else {
		let n = e.args.findIndex((e) => /^mcp-remote(@[\w.-]+)?$/.test(e));
		n >= 0 && (t = e.args.slice(n + 1).find((e) => URL.canParse(e)));
	}
	return t !== void 0 && D6(t) && x6(t) === t ? t : null;
}
function k6(e) {
	return e?.type !== "http" || e.oauth || !D6(e.url) || e.headers.some((e) => e.sensitive || !e.value || e.value.includes("${")) ? null : {
		url: e.url,
		headers: Object.fromEntries(e.headers.map(({ name: e, value: t }) => [e, t]))
	};
}
var A6, j6 = G((() => {
	E6(), A6 = /\.(local|localhost|internal|lan|home\.arpa)$/;
})), M6 = /* @__PURE__ */ ei({ default: () => N6 });
function N6({ endpoint: e }) {
	let [t] = _(() => z.make(I6(e))), n = se(t), r = oe(t);
	if (n._tag === "Failure") throw n.cause;
	if (n._tag !== "Success" || n.waiting) return /* @__PURE__ */ L(o3, {});
	if (n.value._tag === "Failure") {
		let { reason: e } = n.value.failure, t = e._tag === "HttpError" && e.status === 401;
		return /* @__PURE__ */ R("div", {
			role: "alert",
			className: "flex flex-wrap items-center justify-between gap-2 p-5",
			children: [/* @__PURE__ */ L("p", {
				className: "text-muted-foreground",
				children: t ? "This server needs a sign-in, so its tools can’t be listed here." : "Couldn’t load this server’s tools."
			}), !t && /* @__PURE__ */ L(P, {
				size: "sm",
				variant: "outline",
				onClick: r,
				children: "Retry"
			})]
		});
	}
	return /* @__PURE__ */ L(s3, {
		items: n.value.success,
		routers: [],
		filterKey: `toolSearch:mcp:${e.url}`,
		empty: "This server has no tools.",
		children: (e) => /* @__PURE__ */ L(m4, { tool: e })
	});
}
var P6, F6, I6, L6 = G((() => {
	S4(), C3(), P6 = (e, t) => qn.make({
		name: "fide",
		version: "1.0.0",
		timeout: "20 seconds"
	}).pipe(H.provideServiceEffect(qn.Transport, qn.http({
		...e,
		protocol: t
	})), H.flatMap((e) => e.listTools()), H.scoped), F6 = ({ reason: e }) => e._tag === "UnsupportedError" || e._tag === "HttpError" && e.status === 400, I6 = (e) => P6(e, Jn.v2025_11_25).pipe(H.catchIf(F6, () => P6(e, Jn.v2025_06_18)), H.catchIf(F6, () => P6(e, Jn.v2025_03_26)), H.map((e) => e.map((e) => ({
		name: e.name,
		description: e.description ?? "",
		...e.annotations?.readOnlyHint ? { readOnly: !0 } : {},
		...e.title ?? e.annotations?.title ? { title: e.title ?? e.annotations?.title ?? "" } : {},
		inputSchema: e.inputSchema,
		outputSchema: e.outputSchema
	}))), H.provideService(Yn.RequestInit, {
		redirect: "error",
		credentials: "omit",
		referrerPolicy: "no-referrer",
		cache: "no-store"
	}), H.provide(Yn.layer), H.provideService(Xn.TracerPropagationEnabled, !1), H.provideService(Xn.TracerDisabledWhen, () => !0), H.result);
}));
// src/gateway/FideMcpServerTitle.tsx
function R6({ label: e, children: t }) {
	return /* @__PURE__ */ R("div", {
		className: "grid gap-1 py-1.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4",
		children: [/* @__PURE__ */ L("dt", {
			className: "text-muted-foreground",
			children: e
		}), /* @__PURE__ */ L("dd", {
			className: "min-w-0 wrap-anywhere",
			children: t
		})]
	});
}
function z6({ text: e }) {
	let [t, n] = _(!1), r = x6(e);
	return /* @__PURE__ */ R("div", {
		className: "flex items-start justify-between gap-3",
		children: [/* @__PURE__ */ L("span", {
			className: "min-w-0 font-mono text-xs leading-5",
			children: t ? e : r
		}), r !== e && /* @__PURE__ */ L(P, {
			size: "xs",
			variant: "ghost",
			"aria-label": t ? "Hide secret values" : "Show secret values",
			onClick: () => n(!t),
			children: t ? "Hide" : "Show"
		})]
	});
}
function B6({ server: e }) {
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ L(R6, {
			label: "Found in",
			children: /* @__PURE__ */ L("ul", {
				className: "space-y-3",
				children: e.sources.map((e) => /* @__PURE__ */ R("li", { children: [
					/* @__PURE__ */ R("span", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ L(Je, {
								driverKind: e.driver,
								displayName: e.agent,
								badgeContent: "none",
								iconClassName: "size-3.5"
							}),
							e.agent,
							e.disabled && /* @__PURE__ */ L("span", {
								className: "text-xs text-muted-foreground",
								children: "Turned off there"
							})
						]
					}),
					e.project && /* @__PURE__ */ R("span", {
						className: "mt-1 block",
						children: ["Only in ", e.project]
					}),
					/* @__PURE__ */ L("span", {
						className: "mt-1 block font-mono text-xs text-muted-foreground",
						children: e.file
					})
				] }, JSON.stringify([
					e.driver,
					e.file,
					e.project
				])))
			})
		}),
		e.valuesToEnter.length > 0 && /* @__PURE__ */ L(R6, {
			label: "Enter again when adding",
			children: /* @__PURE__ */ L("span", {
				className: "font-mono text-xs",
				children: e.valuesToEnter.join(", ")
			})
		}),
		e.dropped.length > 0 && /* @__PURE__ */ L(R6, {
			label: "Not copied when adding",
			children: e.dropped.join(", ")
		})
	] });
}
function V6({ name: e, icon: t, transport: r, summary: i, signIn: a, fide: o = !1, fields: s, renderControls: c, children: l }) {
	let [u, d] = _(!1), [f, p] = _(!1), { workspace: m, session: h } = gm(), g = he(), v = a ? null : k6(r), y = m && h.id && !o ? O6(r) : null;
	return /* @__PURE__ */ R(I, { children: [
		l,
		/* @__PURE__ */ L("button", {
			type: "button",
			"aria-label": `View MCP server ${e}`,
			className: "absolute inset-0 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
			onClick: () => d(!0),
			children: /* @__PURE__ */ L(qi, {
				className: "absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground",
				"aria-hidden": !0
			})
		}),
		u && /* @__PURE__ */ L(ve, {
			open: !0,
			onOpenChange: d,
			children: /* @__PURE__ */ L(Xe, {
				compact: !v,
				children: /* @__PURE__ */ R("div", {
					className: "flex min-h-0 flex-1 flex-col bg-background text-sm",
					children: [
						/* @__PURE__ */ R("header", {
							className: "flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b py-1.5 ps-5 pe-2",
							children: [
								/* @__PURE__ */ R("div", {
									className: "flex min-w-0 flex-1 items-center gap-2",
									children: [t, /* @__PURE__ */ L(Te, {
										className: "min-w-0",
										children: /* @__PURE__ */ L("span", {
											className: "block truncate text-base",
											children: e
										})
									})]
								}),
								/* @__PURE__ */ L(be, {
									className: "sr-only",
									children: v ? "MCP server details and tools" : "MCP server details"
								}),
								(c || y) && /* @__PURE__ */ R("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [c?.(() => d(!1)), y && /* @__PURE__ */ L(P, {
										size: "sm",
										onClick: () => {
											d(!1), p(!0);
										},
										children: "Make it an app"
									})]
								}),
								/* @__PURE__ */ L(qe, {})
							]
						}),
						/* @__PURE__ */ R("dl", {
							className: v ? "max-h-2/5 shrink-0 overflow-y-auto overscroll-contain border-b px-5 py-3" : "min-h-0 overflow-y-auto overscroll-contain px-5 py-3",
							children: [
								/* @__PURE__ */ L(R6, {
									label: r?.type === "stdio" ? "Command" : "Address",
									children: i === void 0 ? "SSE transport" : /* @__PURE__ */ L(z6, { text: i })
								}),
								s,
								!v && /* @__PURE__ */ L(R6, {
									label: "Tools",
									children: y ? "Can’t be listed here. Make it an app to see and run its tools in Fide." : r?.type === "stdio" ? "Can’t be listed here, because this server runs as a command on the environment." : "This server’s tools can’t be listed here."
								})
							]
						}),
						v && /* @__PURE__ */ L(n, {
							fallback: /* @__PURE__ */ L(Y0, { label: "Loading tools" }),
							children: /* @__PURE__ */ L(G6, { endpoint: v }, JSON.stringify(v))
						})
					]
				})
			})
		}),
		f && m && y && /* @__PURE__ */ L(n, {
			fallback: null,
			children: /* @__PURE__ */ L(K6, {
				workspace: m,
				initial: {
					name: e,
					url: y
				},
				onClose: () => p(!1),
				onImported: ({ id: e }) => {
					Y_(m.publicId), g({
						hash: i1("Apps"),
						state: { fideOpenApp: {
							workspace: m.publicId,
							id: e
						} },
						search: !0,
						resetScroll: !1,
						hashScrollIntoView: !1
					});
				}
			})
		})
	] });
}
function H6({ config: e, scope: t, status: n, controls: r, onEdit: i, connection: a, ...o }) {
	return /* @__PURE__ */ L(V6, {
		...o,
		transport: e?.transport,
		fide: a !== void 0 || o.name.startsWith("fide-"),
		fields: /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(R6, {
			label: "Used in",
			children: t
		}), /* @__PURE__ */ L(R6, {
			label: "Status",
			children: /* @__PURE__ */ L("span", {
				className: "flex flex-wrap items-center gap-2",
				children: n
			})
		})] }),
		renderControls: r || i || a ? (e) => /* @__PURE__ */ R(I, { children: [
			r,
			i && /* @__PURE__ */ L(P, {
				size: "sm",
				variant: "outline",
				onClick: () => {
					e(), i();
				},
				children: "Edit server"
			}),
			a && /* @__PURE__ */ L(P, {
				size: "sm",
				onClick: () => {
					e(), a.open();
				},
				children: "Manage workspace server"
			})
		] }) : void 0
	});
}
function U6(e) {
	let { workspace: t, session: n } = gm();
	return !t || !n.id || !e.name.startsWith("fide-") || e.config?.transport.type !== "http" ? /* @__PURE__ */ L(H6, { ...e }) : /* @__PURE__ */ L(W6, {
		...e,
		workspace: t.publicId
	});
}
function W6({ workspace: e, ...t }) {
	let { name: n, config: r } = t, i = J_(), a = X_(e, i.gatewayConnectedClientsAtom(e)), o = X_(e, i.mcpConnectionsAtom(e)), s = he(), c = a.data && r && i2(e, a.data.gatewayOrigin, o.data ?? [], n, r);
	return c ? /* @__PURE__ */ R(H6, {
		...t,
		name: c.name,
		icon: /* @__PURE__ */ L(hv, {
			source: { kind: "fide" },
			size: "sm"
		}),
		connection: { open: () => void s({
			hash: s1(e, c.id),
			state: { fideConnectionFromMcp: !0 },
			search: !0,
			resetScroll: !1,
			hashScrollIntoView: !1
		}) },
		children: [/* @__PURE__ */ L(hv, {
			source: { kind: "fide" },
			size: "sm"
		}), /* @__PURE__ */ L("span", {
			className: r.enabled ? "truncate text-sm font-medium" : "truncate text-sm font-medium text-muted-foreground",
			children: c.name
		})]
	}) : /* @__PURE__ */ L(H6, { ...t });
}
var G6, K6, q6 = G((() => {
	J(), X0(), xm(), _v(), r1(), d1(), b2(), E6(), j6(), G6 = o(() => Promise.resolve().then(() => (L6(), M6))), K6 = o(() => Promise.resolve().then(() => (Q2(), X2)).then((e) => ({ default: e.ImportMcpDialog })));
}));
// src/projectMcpShortcuts.ts
function J6(e, t, n, r) {
	return !n || !Object.keys(n.projectSettingsOverrides).length ? [] : e.flatMap((e) => {
		let i = 0;
		for (let a of e.memberProjects) a.environmentId === t && n.projectSettingsOverrides[a.id]?.mcpServers && (i += Object.keys(Ot(n, a.id)).filter((e) => !r?.has(e)).length);
		return i ? [{
			group: e,
			count: i
		}] : [];
	});
}
var Y6 = G((() => {}));
// src/McpProjectShortcuts.tsx
function X6({ environmentId: e, settings: t, managed: n }) {
	let { groups: r, selectScope: i } = ot(), a = J6(r, e, t, n);
	if (!a.length) return null;
	let o = st(a.map(({ group: e }) => e));
	return /* @__PURE__ */ R("div", {
		className: "flex flex-wrap items-center gap-1.5 px-3 text-xs text-muted-foreground sm:px-4",
		children: [/* @__PURE__ */ L("span", {
			className: "me-1",
			children: "Also in projects:"
		}), a.map(({ group: t, count: n }) => {
			let r = (o.get(t.displayName) ?? 0) > 1 ? t.workspaceRoot : t.displayName;
			return /* @__PURE__ */ R(P, {
				size: "xs-pill",
				variant: "outline",
				className: "max-w-full",
				title: t.workspaceRoot,
				onClick: () => i(ct({ machine: e }, t.projectKey)),
				children: [
					/* @__PURE__ */ L(Ee, {
						project: t,
						className: "size-3.5 shrink-0",
						defer: a.length > 6
					}),
					/* @__PURE__ */ L("span", {
						className: "max-w-48 truncate",
						dir: "auto",
						children: r
					}),
					/* @__PURE__ */ L("span", {
						className: "rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums",
						children: n
					})
				]
			}, t.projectKey);
		})]
	});
}
var Z6, Q6 = G((() => {
	Y6(), Z6 = {
		selectEnvironment: "Select an environment to manage its servers.",
		emptyProject: "No additional project servers",
		emptyEnvironment: "No additional environment servers",
		project: "Project servers",
		environment: "Environment servers",
		unsupported: "This environment does not support project settings."
	};
}));
// src/mcpServerToggle.ts
function $6(e, t, n) {
	return (r) => {
		let i = n === void 0 ? r.mcpServers : Ot(r, n), a = ht(i, e);
		if (!a) throw Error(`${e} is no longer configured here. Check the server list.`);
		return kt(e, {
			...a,
			enabled: t
		}, n);
	};
}
var eb = G((() => {}));
// src/FideToolsSettingsPanel.tsx
async function tb(e, t, n, r) {
	try {
		let i = await Qt(e, t, n);
		i._tag === "Failure" && U.add({
			type: "error",
			title: r,
			description: Yt(i.cause, n)
		});
	} catch (e) {
		U.add({
			type: "error",
			title: r,
			description: e instanceof Error ? e.message : String(e)
		});
	}
}
function nb({ workspaceServers: e }) {
	let { environment: t } = ot();
	return t === null ? /* @__PURE__ */ L(Ge, {
		id: "mcp-servers",
		title: Z6.environment,
		children: /* @__PURE__ */ L(We, { title: Z6.selectEnvironment })
	}) : /* @__PURE__ */ L(rb, {
		workspaceServers: e,
		environmentLabel: t.label,
		environmentId: t.environmentId
	}, t.environmentId);
}
function rb({ environmentId: e, environmentLabel: t, workspaceServers: n }) {
	let r = Wt(), i = Gt(), { scope: a, groups: o } = ot(), s = he(), c = se(Zt.settingsValueAtom(e)), l = se(Zt.mcpGatewaySignInStart.permissionAtom(e)), u = a.kind === "project" || a.kind === "checkout", d = se(Zt.configValueAtom(e)), f = new Set(n?.names.filter((e) => {
		let t = c && o2(c, e, n.url);
		return t === "all" || !!t?.length;
	})), p = u ? a.members.filter((t) => t.environmentId === e) : [], m = wt(se(nn), e, u ? p.map((e) => e.id) : null), h = c?.codexMcpToolApprovals.filter(({ projectId: e }) => !u || p.some((t) => t.id === e)) ?? [], g = Dt(e, m.length || h.length ? o.map((e) => ({
		label: e.displayName,
		projects: e.memberProjects
	})) : []), v = c?.mcpServers ?? {}, [y, b] = _(null), x = vn({
		scopeLabel: t,
		environmentId: e,
		onAdded: (e, t) => {
			t.transport.type === "http" && b(e);
		}
	}), S = $t(e, Nt), C = l && S && c !== null, w = C && !u, T = l && !S ? r`This connection lacks permission to change settings on the selected environment.` : void 0, E = T ?? (l && u ? r`These servers apply to the whole environment. Select All projects to change them.` : void 0), D = Jt(e), O = D && r`Managed by ${{ organization: D.organization }}.`, k = (e) => Pt(D, `mcpServers.${e}`) ? O : void 0, A = D?.lockedSettings.includes("mcpServers") ? O : void 0, j = Pt(D, "disabledAgentMcpServers") ? O : void 0;
	return /* @__PURE__ */ R(I, { children: [
		l && c && m.length > 0 ? /* @__PURE__ */ L(Ge, {
			id: "mcp-failures",
			title: r`Needs attention`,
			children: m.map((t) => {
				let { name: n, provider: i, signIn: a, definedBy: o, projectId: l } = t, u = l ? g.get(l) : void 0, d = Ct(c, t), f = Pt(D, St(t)) ? O : void 0;
				return /* @__PURE__ */ L(We, {
					title: /* @__PURE__ */ R("span", {
						className: "flex min-w-0 flex-wrap items-center gap-x-2",
						children: [/* @__PURE__ */ R("span", {
							className: "flex min-w-0 items-center gap-2",
							children: [/* @__PURE__ */ L("span", {
								"aria-hidden": !0,
								className: "size-2 shrink-0 rounded-full bg-warning"
							}), /* @__PURE__ */ L("span", {
								className: "min-w-0 break-all",
								children: n
							})]
						}), l ? /* @__PURE__ */ L("span", {
							className: "min-w-0 break-all text-xs text-muted-foreground",
							children: u?.label ?? l
						}) : null]
					}),
					description: a ? /* @__PURE__ */ R("span", {
						className: "flex flex-wrap gap-x-2",
						children: [r`${{ provider: i }} needs a sign-in`, /* @__PURE__ */ L(F, {
							onClick: () => {
								let t = Bt(e, a.threadId);
								s({
									to: "/$environmentId/$threadId",
									params: qt(Kt(t, ze(t), !1))
								});
							},
							children: r`Open thread`
						})]
					}) : r`Failed to start in ${{ provider: i }}`,
					control: /* @__PURE__ */ R("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ L(rn, {
							environmentId: e,
							server: n,
							target: a
						}), d ? /* @__PURE__ */ L(xn, {
							lockedReason: f,
							disabledReason: o === "project" && S ? void 0 : E,
							children: /* @__PURE__ */ L(wn, {
								environmentId: e,
								name: n,
								source: d,
								projectLabel: o === "project" ? u?.workspaceRoot ?? l ?? void 0 : void 0,
								disabled: f !== void 0 || (o === "project" ? !S : !w)
							})
						}) : null]
					})
				}, xt(t));
			})
		}) : null,
		p.map((n) => {
			if (!c) return null;
			let r = `projectSettingsOverrides.${n.id}.mcpServers`, i = d?.environment.capabilities.projectSettingsOverrides === !0;
			return /* @__PURE__ */ L(ib, {
				environmentId: e,
				project: n,
				environmentLabel: t,
				managedNames: f,
				configs: Ot(c, n.id),
				canManage: l,
				canEdit: C && i,
				editDisabledReason: i ? T : Z6.unsupported,
				addLockedReason: Pt(D, r) ? O : void 0,
				lockedReason: (e) => Pt(D, r + "." + e) ? O : void 0,
				...d?.environment.capabilities.projectMcpServerEdits === !0 ? { onEdit: (e, t) => x.edit(e, t, n.id) } : {},
				sectionId: `project-mcp-servers-${n.id}`,
				title: Z6.project,
				description: /* @__PURE__ */ L("span", {
					className: "block break-all",
					children: n.workspaceRoot
				})
			}, n.id);
		}),
		/* @__PURE__ */ L(ib, {
			environmentId: e,
			environmentLabel: t,
			managedNames: f,
			configs: v,
			canManage: l,
			canEdit: w,
			editDisabledReason: E,
			lockedReason: k,
			onEdit: x.edit,
			signInNext: y,
			onSignInNextHandled: () => b(null),
			sectionId: "mcp-servers",
			description: t,
			title: Z6.environment,
			headerAction: l ? /* @__PURE__ */ L(xn, {
				lockedReason: A,
				disabledReason: T,
				children: /* @__PURE__ */ R(P, {
					size: "sm",
					variant: "outline",
					disabled: !C || !!A,
					onClick: x.add,
					children: [/* @__PURE__ */ L(no, { "aria-hidden": !0 }), /* @__PURE__ */ L(W, { children: "Add server" })]
				})
			}) : null
		}),
		l && !u && /* @__PURE__ */ L(X6, {
			environmentId: e,
			settings: c,
			managed: f
		}),
		l ? /* @__PURE__ */ L(ob, {
			environmentId: e,
			settings: c,
			canSwitch: S && c !== null && !u,
			canAdd: w,
			addLockedReason: A,
			switchLockedReason: j,
			editDisabledReason: E,
			onImport: x.importServer
		}) : null,
		h.length > 0 ? /* @__PURE__ */ R(Rt, {
			id: "remembered-tool-approvals",
			title: i(It),
			summary: i(Lt(h.length)),
			children: [h.map((t) => {
				let n = [g.get(t.projectId)?.label ?? t.projectId, c?.providerInstances[t.instanceId]?.displayName ?? (t.instanceId === "codex" ? "Codex" : t.instanceId)].join(" · ");
				return /* @__PURE__ */ L(We, {
					title: t.tool,
					description: n,
					control: /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						disabled: !S,
						"aria-label": `${r`Revoke approval for ${{ tool: t.tool }}`} · ${n}`,
						onClick: () => void tb(e, { revokeCodexMcpToolApprovals: [t] }, i, "Couldn’t revoke tool approval"),
						children: /* @__PURE__ */ L(W, { children: "Revoke" })
					})
				}, Ft(t));
			}), /* @__PURE__ */ L("div", {
				className: "flex justify-end px-3 py-2 sm:px-4",
				children: /* @__PURE__ */ L(P, {
					variant: "ghost",
					size: "sm",
					disabled: !S,
					onClick: () => void tb(e, { revokeCodexMcpToolApprovals: h }, i, "Couldn’t reset tool approvals"),
					children: /* @__PURE__ */ L(W, { children: "Reset all" })
				})
			})]
		}) : null,
		x.dialog
	] });
}
function ib({ managedNames: e, environmentLabel: t, addLockedReason: n, environmentId: r, project: i, configs: a, canManage: o, canEdit: s, editDisabledReason: c, lockedReason: l, onEdit: u, signInNext: d = null, onSignInNextHandled: f, sectionId: p, title: m, description: h, headerAction: g }) {
	let v = Gt(), [y, b] = _(null), x = c ?? (u ? void 0 : "Update this environment to add project MCP servers."), S = vn({
		environmentId: r,
		...i && { addToProject: { id: i.id } },
		scopeLabel: i ? `${i.workspaceRoot} · ${t}` : t,
		onAdded: b
	}), C = i?.id, w = Xt(Zt.mcpGatewayServers({
		environmentId: r,
		input: C === void 0 ? {} : { projectId: C }
	}), v);
	if (C !== void 0 && w.data !== null && w.data.projectId !== C) return null;
	let T = (e) => /* @__PURE__ */ L(Ge, {
		id: p,
		title: m,
		description: h,
		headerAction: i && o ? /* @__PURE__ */ R(xn, {
			disabledReason: x,
			lockedReason: n,
			children: [/* @__PURE__ */ R(P, {
				size: "sm",
				variant: "outline",
				disabled: !s || !!x || !!n,
				onClick: S.add,
				children: [/* @__PURE__ */ L(no, { "aria-hidden": !0 }), /* @__PURE__ */ L(W, { children: "Add server" })]
			}), S.dialog]
		}) : g,
		children: e
	}), E = c === void 0 ? null : /* @__PURE__ */ L("p", {
		className: "px-4 py-2 text-xs text-muted-foreground first:rounded-t-xl",
		children: c
	});
	if (w.data === null) return T(/* @__PURE__ */ R(I, { children: [E, w.error === null ? /* @__PURE__ */ L(We, {
		title: /* @__PURE__ */ R("span", {
			className: "inline-flex items-center gap-2",
			children: [/* @__PURE__ */ L(_n, {
				size: "sm",
				tone: "muted"
			}), /* @__PURE__ */ L(W, { children: "Checking your MCP servers…" })]
		}),
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true"
	}) : /* @__PURE__ */ L(We, {
		title: /* @__PURE__ */ L(W, { children: "Couldn't check your MCP servers" }),
		description: /* @__PURE__ */ L("span", {
			role: "alert",
			children: w.error
		}),
		control: /* @__PURE__ */ L(P, {
			variant: "outline",
			size: "sm",
			onClick: () => w.refresh(),
			children: /* @__PURE__ */ L(W, { children: "Try again" })
		})
	})] }));
	let D = w.data.servers.filter((t) => !e.has(t.name));
	if (!D.length) return T(/* @__PURE__ */ R(I, { children: [E, /* @__PURE__ */ L(We, {
		title: i ? Z6.emptyProject : Z6.emptyEnvironment,
		description: i ? null : o ? /* @__PURE__ */ L(W, { children: "Add one here, or from the servers your agents use below." }) : /* @__PURE__ */ L(W, { children: "No MCP servers configured on this environment." })
	})] }));
	let O = vt(w.data.enabled, D), { groups: k, showGroupHeaders: A } = yt(D), j = o ? sb : cb, M = O !== null || c !== void 0;
	return T(/* @__PURE__ */ R(I, { children: [
		O === null ? null : /* @__PURE__ */ L("p", {
			className: "px-4 py-2 text-xs text-muted-foreground first:rounded-t-xl",
			children: v(dt[O])
		}),
		E,
		/* @__PURE__ */ L("div", {
			className: "@container/tools-table",
			children: /* @__PURE__ */ R("div", {
				className: j,
				children: [/* @__PURE__ */ R("div", {
					"aria-hidden": !0,
					className: ke("hidden border-b border-border/50 px-4 py-2 text-xs font-normal text-muted-foreground/75 @min-[42rem]/tools-table:grid @min-[42rem]/tools-table:items-center", !M && "rounded-t-xl", ub),
					children: [
						/* @__PURE__ */ L("span", { children: /* @__PURE__ */ L(W, {
							context: "table column heading for MCP server name",
							children: "Server"
						}) }),
						/* @__PURE__ */ L("span", { children: /* @__PURE__ */ L(W, {
							context: "table column heading for MCP server URL or command",
							children: "Address or command"
						}) }),
						/* @__PURE__ */ L("span", { children: dv }),
						o ? /* @__PURE__ */ L("span", {}) : null
					]
				}), k.flatMap(({ group: e, servers: t }, n) => [...A ? [/* @__PURE__ */ L("h3", {
					className: ke("px-4 pt-2.5 pb-1 text-xs font-medium text-muted-foreground @min-[42rem]/tools-table:hidden", n > 0 && "border-t border-border/50"),
					children: v(ft[e])
				}, `group:${e}`)] : [], ...t.map((e, t) => /* @__PURE__ */ L(ab, {
					environmentId: r,
					project: i,
					server: e,
					config: ht(a, e.name),
					canManage: o,
					canEdit: s,
					isRefreshing: w.isPending,
					divided: t > 0 || n > 0,
					topRoundedOnNarrow: !M && !A && n === 0 && t === 0,
					lockedReason: l(e.name),
					editDisabledReason: c,
					onEdit: u,
					signInNext: (i ? y : d) === e.name,
					onSignInNextHandled: i ? () => b(null) : f,
					onRecheck: () => w.refresh()
				}, `server:${e.name}`))])]
			})
		})
	] }));
}
function ab({ environmentId: e, project: t, server: n, config: r, canManage: i, canEdit: a, isRefreshing: o, divided: s, topRoundedOnNarrow: c, lockedReason: l, editDisabledReason: u, onEdit: f, signInNext: p, onSignInNextHandled: m, onRecheck: h }) {
	let g = Wt(), v = Gt(), b = tn(Zt.mcpGatewaySignInStart, { reportFailure: !1 }), x = tn(Zt.mcpGatewaySignInComplete, { reportFailure: !1 }), S = tn(Zt.mcpGatewaySignOut, { reportFailure: !1 }), [C, w] = _(!1), [T, E] = _(!1), D = t?.id, O = {
		server: n.name,
		...D === void 0 ? {} : { projectId: D }
	}, { begin: k, dialog: A } = an({
		server: n.name,
		start: async () => {
			let t = await b({
				environmentId: e,
				input: O
			});
			return t._tag === "Failure" ? {
				ok: !1,
				message: Yt(t.cause, v)
			} : {
				ok: !0,
				value: t.value.authorizationUrl
			};
		},
		complete: async (t) => {
			let n = await x({
				environmentId: e,
				input: {
					...O,
					callbackUrl: t
				}
			});
			return n._tag === "Failure" ? {
				ok: !1,
				message: Yt(n.cause, v)
			} : {
				ok: !0,
				value: n.value
			};
		}
	}), j = async () => {
		E(!0);
		let t = await S({
			environmentId: e,
			input: O
		});
		E(!1), U.add(t._tag === "Failure" ? {
			type: "error",
			title: g`Couldn't sign out of ${{ server: n.name }}`,
			description: Yt(t.cause, v)
		} : {
			type: "success",
			title: g`Signed out of ${{ server: n.name }}`
		});
	}, M = mt(n), N = Et(n);
	d(() => {
		p && (m?.(), N && i && k());
	}, [
		p,
		N,
		i,
		k,
		m
	]);
	let ee = Tt(n, r), te = ee === null ? null : /* @__PURE__ */ L(Sn, {
		note: ee,
		project: D !== void 0
	}), ne = n.unavailable === "turned-off", re = n.signIn === "signed-in" ? /* @__PURE__ */ L(P, {
		variant: "outline",
		size: "sm",
		disabled: T,
		"aria-busy": T,
		"aria-label": g`Sign out of ${{ server: n.name }}`,
		onClick: () => void j(),
		children: T ? /* @__PURE__ */ L(W, { children: "Signing out…" }) : /* @__PURE__ */ L(W, { children: "Sign out" })
	}) : M === "needs-sign-in" ? /* @__PURE__ */ L(P, {
		variant: N ? "default" : "outline",
		size: "sm",
		disabled: !N,
		"aria-label": g`Sign in to ${{ server: n.name }}`,
		onClick: () => void k(),
		children: /* @__PURE__ */ L(W, { children: "Sign in" })
	}) : ee?.kind === "unreachable" ? /* @__PURE__ */ L(P, {
		variant: "outline",
		size: "sm",
		disabled: o,
		"aria-busy": o,
		"aria-label": g`Check ${{ server: n.name }} again`,
		onClick: h,
		children: o ? /* @__PURE__ */ L(W, { children: "Checking…" }) : /* @__PURE__ */ L(W, { children: "Check again" })
	}) : null, F = i && (n.signIn === "signed-in" || r) ? /* @__PURE__ */ R(I, { children: [n.signIn === "signed-in" && re, r && /* @__PURE__ */ L(xn, {
		lockedReason: l,
		disabledReason: u,
		children: /* @__PURE__ */ L(wn, {
			environmentId: e,
			name: n.name,
			source: {
				transport: r.transport,
				...t === void 0 ? {} : { projectId: t.id }
			},
			projectLabel: t?.workspaceRoot,
			disabled: !a || l !== void 0
		})
	})] }) : null, ie = i && /* @__PURE__ */ R(I, { children: [n.signIn !== "signed-in" && re, r && f && /* @__PURE__ */ L(xn, {
		lockedReason: l,
		disabledReason: u,
		children: /* @__PURE__ */ L(y, {
			checked: r.enabled,
			disabled: !a || l !== void 0 || C,
			"aria-label": n.name,
			onCheckedChange: (t) => {
				w(!0), tb(e, $6(n.name, t, D), v, `Couldn’t turn ${t ? "on" : "off"} ${n.name}`).finally(() => w(!1));
			}
		})
	})] });
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		className: ke("relative isolate grid min-h-11 items-center gap-y-0.5 px-4 py-2 pr-10 transition-colors last:rounded-b-xl hover:bg-accent/50", i ? "grid-cols-[minmax(0,1fr)_auto] gap-x-3" : "grid-cols-1", ub, s && "border-t border-border/50", c && "@max-[42rem]/tools-table:rounded-t-xl"),
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [
					/* @__PURE__ */ L(U6, {
						name: n.name,
						icon: /* @__PURE__ */ L(cn, {
							icon: n.icon,
							command: r?.transport.type === "stdio"
						}),
						config: r,
						signIn: n.signIn === "signed-in" || n.signIn === "signed-out",
						summary: n.summary,
						scope: t?.workspaceRoot ?? "All projects",
						status: /* @__PURE__ */ R(I, { children: [M !== "other" && v(ft[M]), te] }),
						controls: F,
						onEdit: i && a && !l && f && r ? () => f(n.name, r) : void 0,
						children: /* @__PURE__ */ L(Cn, {
							name: n.name,
							icon: n.icon,
							command: r?.transport.type === "stdio",
							dimmed: ne
						})
					}),
					l === void 0 ? null : /* @__PURE__ */ L(gn, {
						render: /* @__PURE__ */ L("span", {
							tabIndex: 0,
							role: "img",
							"aria-label": l,
							className: "inline-flex shrink-0 cursor-default items-center rounded-xs text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
						}),
						label: l,
						children: /* @__PURE__ */ L(Mi, {
							"aria-hidden": !0,
							className: "size-3.5"
						})
					}),
					te === null ? null : /* @__PURE__ */ L("span", {
						className: "inline-flex shrink-0 @min-[42rem]/tools-table:hidden",
						children: te
					})
				]
			}),
			/* @__PURE__ */ L("div", {
				className: "col-start-1 row-start-2 min-w-0 @min-[42rem]/tools-table:col-start-2 @min-[42rem]/tools-table:row-start-1",
				children: /* @__PURE__ */ L(Tn, { summary: x6(n.summary) })
			}),
			/* @__PURE__ */ L("div", {
				className: "hidden min-w-0 @min-[42rem]/tools-table:block",
				children: te ?? (M !== "other" && /* @__PURE__ */ L(Ke, {
					size: "sm",
					variant: M === "signed-in" ? "success" : "warning",
					children: v(ft[M])
				}))
			}),
			i ? /* @__PURE__ */ L("div", {
				className: "pointer-events-none relative z-10 col-start-2 row-span-2 row-start-1 flex items-center justify-end gap-2 [&>*]:pointer-events-auto @min-[42rem]/tools-table:col-start-4 @min-[42rem]/tools-table:row-span-1",
				children: ie
			}) : null
		]
	}), A] });
}
function ob({ environmentId: e, settings: t, canSwitch: n, canAdd: r, addLockedReason: i, switchLockedReason: a, editDisabledReason: o, onImport: s }) {
	let c = Wt(), l = Gt(), u = Xt(Zt.agentMcpServers({
		environmentId: e,
		input: {}
	}), l), [d, f] = Mv("mcpAgent", ut), p = se(Zt.configValueAtom(e), (e) => e?.environment.capabilities.agentMcpServerUpdates === !0), m = t ?? db, h = m.mcpServers, g = (t) => /* @__PURE__ */ L(xn, {
		lockedReason: a,
		disabledReason: o,
		children: /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			"aria-label": c`Turn ${{ server: t }} back on for agents in T3 Code`,
			disabled: !n || a !== void 0,
			onClick: () => void tb(e, p ? { setAgentMcpServerOff: {
				name: t,
				off: !1
			} } : (e) => Vt(e, {
				server: t,
				off: !1
			}), l, `Couldn’t turn on ${t} for agents`),
			children: /* @__PURE__ */ L(W, {
				context: "lets agents load an MCP server again",
				children: "Turn on"
			})
		})
	}), _ = (e, t) => /* @__PURE__ */ L(Ge, {
		id: "agent-mcp-servers",
		title: c`Found in your agents`,
		description: /* @__PURE__ */ L(W, { children: "Servers from your agents' own configs. Adding one copies it to T3 Code without changing their files." }),
		headerAction: t,
		children: e
	});
	if (u.data === null) return _(u.error === null ? /* @__PURE__ */ L(We, {
		title: /* @__PURE__ */ R("span", {
			className: "inline-flex items-center gap-2",
			children: [/* @__PURE__ */ L(_n, {
				size: "sm",
				tone: "muted"
			}), /* @__PURE__ */ L(W, { children: "Reading your agents' configs…" })]
		}),
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true"
	}) : /* @__PURE__ */ L(We, {
		title: /* @__PURE__ */ L(W, { children: "Couldn't read your agents' configs" }),
		description: /* @__PURE__ */ L("span", {
			role: "alert",
			children: u.error
		}),
		control: /* @__PURE__ */ L(P, {
			variant: "outline",
			size: "sm",
			onClick: () => u.refresh(),
			children: /* @__PURE__ */ L(W, { children: "Try again" })
		})
	}));
	let v = new Set(Object.keys(h)), { agents: y, shown: b, servers: x, unlisted: S } = pt(u.data.servers, m, d);
	if (x.length === 0 && S.length === 0) return _(/* @__PURE__ */ L(We, {
		title: /* @__PURE__ */ L(W, { children: "No MCP servers found" }),
		description: /* @__PURE__ */ L(W, { children: "None of Claude, Codex, Grok Build, GitHub Copilot, Kiro, Antigravity or fx names one in its config." })
	}));
	let C = y.length < 2 ? void 0 : /* @__PURE__ */ R(ln, {
		value: b,
		onValueChange: (e) => {
			e !== null && f(e);
		},
		children: [/* @__PURE__ */ L(mn, {
			"aria-label": c`Show servers from`,
			className: "min-w-40",
			size: "sm",
			children: /* @__PURE__ */ L(hn, { children: b === ut ? /* @__PURE__ */ L(W, { children: "All agents" }) : /* @__PURE__ */ L(bn, { source: y.find((e) => e.driver === b) }) })
		}), /* @__PURE__ */ R(pn, { children: [/* @__PURE__ */ L(fn, {
			value: ut,
			children: /* @__PURE__ */ L(W, { children: "All agents" })
		}), y.map((e) => /* @__PURE__ */ L(fn, {
			value: e.driver,
			children: /* @__PURE__ */ L(bn, { source: e })
		}, e.driver))] })]
	});
	return _(/* @__PURE__ */ L("div", {
		className: "@container/tools-table",
		children: /* @__PURE__ */ R("div", {
			className: lb,
			children: [
				/* @__PURE__ */ R("div", {
					"aria-hidden": !0,
					className: ke("hidden border-b border-border/50 px-4 py-2 text-xs font-normal text-muted-foreground/75 first:rounded-t-xl @min-[42rem]/tools-table:grid @min-[42rem]/tools-table:items-center", ub),
					children: [
						/* @__PURE__ */ L("span", { children: /* @__PURE__ */ L(W, {
							context: "table column heading for MCP server name",
							children: "Server"
						}) }),
						/* @__PURE__ */ L("span", { children: /* @__PURE__ */ L(W, {
							context: "table column heading for MCP server URL or command",
							children: "Address or command"
						}) }),
						/* @__PURE__ */ L("span", { children: /* @__PURE__ */ L(W, {
							context: "table column heading for which agents configure an MCP server",
							children: "From"
						}) }),
						/* @__PURE__ */ L("span", {})
					]
				}),
				x.map((e, t) => {
					let n = bt(e, h), a = e.transport === void 0, l = Ht(m, e.name), u = n || a || l, d = gt(e.sources), f = _t(e.sources), p = e.transport === void 0 ? void 0 : At(e.transport), _ = (t) => l ? g(e.name) : n ? /* @__PURE__ */ R(gn, {
						render: /* @__PURE__ */ L("span", { className: "inline-flex cursor-default items-center gap-1 text-xs leading-5 text-muted-foreground" }),
						label: c`Already in T3 Code.`,
						children: [/* @__PURE__ */ L(Ri, {
							"aria-hidden": !0,
							className: "size-3.5 shrink-0"
						}), /* @__PURE__ */ L(W, {
							context: "agent MCP server already added to T3 Code",
							children: "Added"
						})]
					}) : a ? /* @__PURE__ */ R(gn, {
						render: /* @__PURE__ */ L("span", {
							tabIndex: 0,
							className: "inline-flex cursor-default items-center gap-1.5 rounded-xs text-xs leading-5 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
						}),
						label: c`Uses SSE, which T3 Code doesn't support.`,
						children: [/* @__PURE__ */ L("span", {
							"aria-hidden": !0,
							className: "size-2 shrink-0 rounded-full bg-warning"
						}), /* @__PURE__ */ L(W, {
							context: "agent MCP server uses unsupported transport",
							children: "Unsupported"
						})]
					}) : /* @__PURE__ */ L(xn, {
						lockedReason: i,
						disabledReason: o,
						children: /* @__PURE__ */ L(P, {
							size: "sm",
							variant: "outline",
							"aria-label": c`Add ${{ server: e.name }} to T3 Code`,
							disabled: !r,
							onClick: () => {
								t?.(), s(e, jt(e.name, v));
							},
							children: /* @__PURE__ */ L(W, {
								context: "verb, adds an agent's MCP server to T3 Code",
								children: "Add"
							})
						})
					});
					return /* @__PURE__ */ R("div", {
						className: ke("relative isolate grid min-h-10.5 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 px-4 py-2 pr-10 transition-colors last:rounded-b-xl hover:bg-accent/50 @min-[42rem]/tools-table:py-1.5", ub, t > 0 ? "border-t border-border/50" : "@max-[42rem]/tools-table:rounded-t-xl"),
						children: [
							/* @__PURE__ */ L("div", {
								className: "min-w-0",
								children: /* @__PURE__ */ L(V6, {
									name: e.name,
									icon: /* @__PURE__ */ L(cn, {
										icon: e.icon,
										command: e.transport?.type === "stdio"
									}),
									transport: e.transport,
									signIn: !1,
									summary: p,
									fields: /* @__PURE__ */ L(B6, { server: e }),
									renderControls: _,
									children: /* @__PURE__ */ L(Cn, {
										name: e.name,
										icon: e.icon,
										command: e.transport?.type === "stdio",
										dimmed: u
									})
								})
							}),
							/* @__PURE__ */ L("div", {
								className: "col-start-1 row-start-2 min-w-0 @min-[42rem]/tools-table:col-start-2 @min-[42rem]/tools-table:row-start-1",
								children: p === void 0 ? e.unsupported === "sse" ? /* @__PURE__ */ L("span", {
									className: "block truncate text-xs leading-5 text-muted-foreground",
									children: /* @__PURE__ */ L(W, { children: "SSE transport" })
								}) : null : /* @__PURE__ */ L(Tn, { summary: x6(p) })
							}),
							/* @__PURE__ */ L("div", {
								className: "col-start-1 row-start-3 min-w-0 @min-[42rem]/tools-table:col-start-3 @min-[42rem]/tools-table:row-start-1",
								children: /* @__PURE__ */ R(gn, {
									render: /* @__PURE__ */ L("span", {
										tabIndex: 0,
										className: "inline-flex max-w-full cursor-default items-center gap-1.5 rounded-xs text-xs leading-5 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
									}),
									label: f,
									className: "whitespace-pre-line",
									children: [/* @__PURE__ */ L(yn, {
										sources: e.sources,
										dimmed: u
									}), /* @__PURE__ */ L("span", {
										className: "truncate",
										children: d
									})]
								})
							}),
							/* @__PURE__ */ L("div", {
								className: "pointer-events-none relative z-10 col-start-2 row-span-3 row-start-1 flex items-center justify-end [&>*]:pointer-events-auto @min-[42rem]/tools-table:col-start-4 @min-[42rem]/tools-table:row-span-1",
								children: _()
							})
						]
					}, `${e.name}\n${e.sources.map((e) => `${e.file}:${e.project ?? ""}`).join("\n")}`);
				}),
				S.map((e, t) => /* @__PURE__ */ R("div", {
					className: ke("grid min-h-10.5 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-2 pr-10 last:rounded-b-xl @min-[42rem]/tools-table:py-1.5", ub, x.length + t > 0 ? "border-t border-border/50" : "@max-[42rem]/tools-table:rounded-t-xl"),
					children: [/* @__PURE__ */ L("div", {
						className: "min-w-0",
						children: /* @__PURE__ */ L(Cn, {
							name: e,
							icon: void 0,
							command: !1,
							dimmed: !0
						})
					}), /* @__PURE__ */ L("div", {
						className: "col-start-2 row-start-1 flex items-center justify-end @min-[42rem]/tools-table:col-start-4",
						children: g(e)
					})]
				}, `off:${e}`))
			]
		})
	}), C);
}
var sb, cb, lb, ub, db, fb = G((() => {
	Pv(), mv(), q6(), E6(), b2(), Q6(), J(), eb(), sb = "@min-[42rem]/tools-table:grid @min-[42rem]/tools-table:grid-cols-[13rem_minmax(0,1fr)_max-content_max-content]", cb = "@min-[42rem]/tools-table:grid @min-[42rem]/tools-table:grid-cols-[13rem_minmax(0,1fr)_max-content]", lb = "@min-[42rem]/tools-table:grid @min-[42rem]/tools-table:grid-cols-[13rem_minmax(0,1fr)_minmax(9rem,11.5rem)_max-content]", ub = "@min-[42rem]/tools-table:col-span-full @min-[42rem]/tools-table:grid-cols-subgrid @min-[42rem]/tools-table:gap-x-4", db = {
		disabledAgentMcpServers: [],
		mcpServers: {},
		projectSettingsOverrides: {}
	};
}));
// src/gateway/GatewayConnectedClients.tsx
function pb({ client: e }) {
	let [t, n] = _(!1), r = e.name?.trim().toLowerCase();
	if (r === "t3 code") return /* @__PURE__ */ L(ue, {
		"aria-hidden": !0,
		className: "w-4 shrink-0"
	});
	if (r === "fide") return /* @__PURE__ */ L(d0, { className: "size-4 shrink-0" });
	let i = Mr.find((e) => e.name.toLowerCase() === r)?.logo ?? (e.icon && Nm(e.icon) ? e.icon : null);
	return i && !t ? /* @__PURE__ */ L("img", {
		alt: "",
		src: i,
		referrerPolicy: "no-referrer",
		className: "size-4 shrink-0 rounded-sm object-contain",
		onError: () => n(!0)
	}) : /* @__PURE__ */ L(ao, {
		className: "size-4 shrink-0 text-muted-foreground",
		"aria-hidden": !0
	});
}
function mb({ workspacePublicId: e, query: t, target: n }) {
	let { environments: r } = gr(), [i, a] = _(null), [o, s] = _(!1), [c, l] = _(null), u = g(null);
	d(() => () => u.current?.abort(), []);
	let f = ky(t.data?.clients ?? [], n);
	if (n.kind === "other" && !f.length && !t.error) return null;
	let p = async () => {
		if (i === null || o) return;
		let t = new AbortController();
		u.current = t, s(!0), l(null);
		let n = await Z.revokeConnectedClient(e, i.grant.id, { signal: t.signal });
		t.signal.aborted || (s(!1), n.ok ? (a(null), U_(e)) : l(n.error.message));
	}, m = (() => {
		if (t.error !== null) return /* @__PURE__ */ L(We, {
			title: "Could not load authorizations",
			description: t.error.message,
			control: /* @__PURE__ */ L(P, {
				size: "sm",
				variant: "outline",
				onClick: t.refresh,
				children: "Retry"
			})
		});
		if (t.data === null) return /* @__PURE__ */ L(Y0, { label: "Loading authorizations" });
		if (f.length === 0) return /* @__PURE__ */ L(We, { title: "No applications authorized yet." });
		let e = Oy(f, new Map(r.map((e) => [e.environmentId, lt(e, r)])));
		return /* @__PURE__ */ L(cv, {
			kind: "clients",
			children: f.map((t) => {
				let r = e.get(t.id) ?? t.id;
				return /* @__PURE__ */ L(lv, {
					title: /* @__PURE__ */ R("span", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ L(pb, { client: t }), /* @__PURE__ */ L("span", {
							className: "min-w-0 [overflow-wrap:anywhere]",
							children: r
						})]
					}),
					description: /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ R(tt, {
						render: /* @__PURE__ */ L("span", { tabIndex: 0 }),
						children: [n.kind === "other" && `${Ey(t.access)} · `, t.lastActiveAt === null ? "Not used yet" : /* @__PURE__ */ R(I, { children: ["Last used ", /* @__PURE__ */ L(Nr, { timestamp: t.lastActiveAt })] })]
					}), /* @__PURE__ */ R(et, { children: ["Authorized ", new Date(t.connectedAt).toLocaleString()] })] }),
					control: /* @__PURE__ */ R(P, {
						size: "sm",
						variant: "ghost-muted",
						onClick: () => {
							l(null), a({
								grant: t,
								label: r
							});
						},
						children: ["Revoke", /* @__PURE__ */ R("span", {
							className: "sr-only",
							children: [" ", r]
						})]
					})
				}, t.id);
			})
		});
	})();
	return /* @__PURE__ */ R(I, { children: [
		n.kind !== "other" && /* @__PURE__ */ L("p", {
			className: "mb-4 text-sm text-muted-foreground",
			children: "Removing the last project revokes linked authorizations on that environment. Revoke other sign-ins here."
		}),
		/* @__PURE__ */ L(Ge, {
			hideTitle: n.kind !== "other",
			title: n.kind === "other" ? "Other authorizations" : "Authorized applications",
			children: m
		}),
		/* @__PURE__ */ L(Rn, {
			open: i !== null,
			onOpenChange: (e) => {
				!e && !o && (a(null), l(null));
			},
			children: /* @__PURE__ */ R(Un, { children: [
				/* @__PURE__ */ R(Hn, { children: [/* @__PURE__ */ R(Wn, { children: [
					"Revoke access for ",
					i?.label,
					"?"
				] }), /* @__PURE__ */ R(Bn, { children: [
					i === null ? null : `${i.label} (${Ey(i.grant.access)})`,
					" ",
					"loses access on its next call. Other authorizations stay active."
				] })] }),
				c ? /* @__PURE__ */ L("p", {
					role: "alert",
					className: "px-6 text-xs text-destructive",
					children: c
				}) : null,
				/* @__PURE__ */ R(Vn, { children: [/* @__PURE__ */ L(zn, {
					render: /* @__PURE__ */ L(P, {
						variant: "outline",
						disabled: o
					}),
					children: "Cancel"
				}), /* @__PURE__ */ L(P, {
					variant: "destructive",
					disabled: o,
					onClick: () => void p(),
					children: o ? "Revoking…" : "Revoke"
				})] })
			] })
		})
	] });
}
var hb = G((() => {
	X0(), mv(), J(), S0(), Vm(), B_(), r1();
}));
// src/gateway/gatewayConnections.logic.ts
function gb(e, t) {
	return t.kind === "selected" ? new Set(t.names) : new Set(e.filter((e) => t.kind === "all" || e.readOnly === !0).map((e) => e.name));
}
function _b(e, t, n, r) {
	let i = r.trim().toLowerCase(), a = {
		All: e.length,
		Read: 0,
		Write: 0,
		Selected: 0
	};
	return {
		tools: e.filter((e) => {
			let r = e.readOnly === !0 ? "Read" : "Write", o = t.has(e.name);
			return a[r]++, o && a.Selected++, n !== "All" && (n === "Selected" ? !o : r !== n) ? !1 : !i || e.name.toLowerCase().includes(i) || e.title?.toLowerCase().includes(i) || e.description.toLowerCase().includes(i);
		}),
		counts: a
	};
}
function vb(e, t, n) {
	let r = new Set(e);
	return n ? r.add(t) : r.delete(t), {
		kind: "selected",
		names: [...r]
	};
}
function yb(e) {
	switch (e.kind) {
		case "all": return "All tools";
		case "readOnly": return "Read-only tools";
		case "selected": return e.names.length === 0 ? "No tools selected" : e.names.length === 1 ? "1 tool" : `${e.names.length} tools`;
	}
}
function bb(e) {
	return e.kind === "app" ? "app" : `account:${e.id}`;
}
function xb() {
	if (typeof crypto < "u" && typeof crypto.getRandomValues == "function") {
		let e = /* @__PURE__ */ new Uint8Array(16);
		return crypto.getRandomValues(e), `conn_${Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("")}`;
	}
	let e = Math.random().toString(36).slice(2, 12);
	return `conn_${Date.now().toString(36)}_${e}`;
}
function Sb(e) {
	return e.appLinks.length > 0 ? e.appLinks.map((e) => e.label || e.provider).join(", ") : Object.keys(e.app.requirements.accounts).length > 0 || (e.app.accounts?.declared.length ?? 0) > 0 ? "App account" : "No account needed";
}
function Cb(e, t) {
	let n = e.app.accounts?.declared, r = n !== void 0 && n.length > 0, i = /* @__PURE__ */ new Map(), a = !1;
	if (r) for (let e of n) e.scope === "user" && i.set(e.provider, e.definition.name);
	else {
		let t = Object.entries(e.app.requirements.accounts), n = t.filter(([, e]) => e.scope === "user");
		for (let [, e] of n) i.set(e.provider, e.definition.name);
		let r = new Set(e.appLinks.map((e) => e.requirement));
		a = n.length > 0 && n.every(([, e]) => e.cardinality === "many") && r.size > 0 && t.every(([e, t]) => t.scope === "user" || t.cardinality === "many" || r.has(e));
	}
	let o = new Set(e.linkedAccounts), s = new Set(!r && a ? e.appLinks.flatMap((e) => o.has(e.account) ? [] : [e.account]) : []), c = t.filter((e) => !s.has(e.account.id) && i.has(e.account.provider)).map((e) => ({
		id: e.account.id,
		label: e.account.label || e.provider.definition.name,
		providerId: e.account.provider,
		providerName: e.provider.definition.name,
		linked: o.has(e.account.id)
	})).toSorted((e, t) => Number(t.linked) - Number(e.linked) || e.label.localeCompare(t.label)), l = i.size === 0 || r || a, u = !l, d = u && c.length === 0 ? [...i.values()] : [];
	return {
		allowAppTarget: l,
		appTargetLabel: Sb(e),
		personalAccounts: c,
		requiresPersonalAccount: u,
		missingProviderNames: d
	};
}
function wb(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.allowAppTarget && n.set("app", e.appTargetLabel);
	for (let t of e.personalAccounts) n.set(`account:${t.id}`, t.label);
	return n.size ? t ? t.length ? t.map((e) => n.get(bb(e)) ?? "Account unavailable").join(", ") : "Choose an account" : n.size === 1 ? [...n.values()].join("") : `${n.size} account options` : "No connected accounts";
}
function Tb(e, t) {
	let n = Cb(e, t), r = (e.app.accounts?.declared.length ?? 0) > 0, i;
	return i = r && n.allowAppTarget ? [{ kind: "app" }] : n.personalAccounts[0] ? [{
		kind: "account",
		id: n.personalAccounts[0].id
	}] : n.allowAppTarget ? [{ kind: "app" }] : [], {
		appId: e.app.id,
		runsAs: i,
		tools: { kind: "all" }
	};
}
function Eb(e) {
	return {
		name: e.name,
		toolMode: e.toolMode ?? "optimized",
		apps: e.policy.apps.map((e) => ({
			appId: e.app,
			runsAs: [...e.runsAs],
			tools: e.tools.kind === "selected" ? {
				kind: "selected",
				names: [...e.tools.names]
			} : { kind: e.tools.kind },
			...e.events === void 0 ? {} : { events: e.events }
		}))
	};
}
function Db(e, t, n) {
	let r = e.name.trim(), i = /* @__PURE__ */ new Map();
	for (let r of e.apps) {
		let e = t.get(r.appId);
		if (!e) {
			i.set(r.appId, "This app is no longer accessible. Remove it to save.");
			continue;
		}
		let a = Cb(e, n), o = new Set(a.personalAccounts.map((e) => e.id));
		r.runsAs.length === 0 ? a.missingProviderNames.length > 0 ? i.set(r.appId, `Connect a ${a.missingProviderNames.join(" or ")} account in the Accounts tab first.`) : i.set(r.appId, "Choose an account for this app.") : r.runsAs.some((e) => e.kind === "app" ? !a.allowAppTarget : !o.has(e.id)) ? i.set(r.appId, "A selected account is no longer available for this app. Choose another.") : r.tools.kind === "selected" && r.tools.names.length === 0 && i.set(r.appId, "Choose at least one tool.");
	}
	let a;
	return r.length === 0 ? a = "Enter a name for this server." : r.length > 80 ? a = "Server name must be 80 characters or fewer." : e.apps.length === 0 && (a = "Select at least one app."), {
		valid: a === void 0 && i.size === 0,
		...a === void 0 ? {} : { formError: a },
		appIssues: i
	};
}
function Ob(e) {
	let t = [];
	for (let n of e) {
		let e = n.runsAs[0];
		if (!e) continue;
		let r = [e, ...n.runsAs.slice(1)];
		t.push({
			app: n.appId,
			runsAs: r,
			tools: n.tools.kind === "selected" ? {
				kind: "selected",
				names: [...n.tools.names]
			} : { kind: n.tools.kind },
			...n.events === void 0 ? {} : { events: n.events }
		});
	}
	return t;
}
function kb(e, t) {
	return e.policy.apps.length === 0 ? "No apps selected" : e.policy.apps.map((e) => `${t.get(e.app)?.app.name ?? "Unavailable app"} (${yb(e.tools)})`).join(" · ");
}
var Ab, jb, Mb, Nb = G((() => {
	Ab = "optimized", jb = [
		{
			value: "optimized",
			label: "Optimized",
			description: "Automatically adapts to your agent."
		},
		{
			value: "per-app",
			label: "One tool per app",
			description: "Groups tools under each app."
		},
		{
			value: "all-tools",
			label: "All tools",
			description: "Lists each allowed tool separately."
		},
		{
			value: "legacy",
			label: "Legacy",
			description: "Uses shared search, call, and execute tools."
		}
	], Mb = [
		"All",
		"Read",
		"Write",
		"Selected"
	];
})), Pb, Fb, Ib, Lb, Rb, zb, Bb, Vb = G((() => {
	Pb = (e) => /* @__PURE__ */ L("svg", {
		viewBox: "0 0 256 260",
		fill: "currentColor",
		"aria-hidden": !0,
		...e,
		children: /* @__PURE__ */ L("path", { d: "M239.184 106.203a64.716 64.716 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.716 64.716 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.665 64.665 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.767 64.767 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483Zm-97.56 136.338a48.397 48.397 0 0 1-31.105-11.255l1.535-.87 51.67-29.825a8.595 8.595 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601Zm-104.466-44.61a48.345 48.345 0 0 1-5.781-32.589l1.534.921 51.722 29.826a8.339 8.339 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803ZM23.549 85.38a48.499 48.499 0 0 1 25.58-21.333v61.39a8.288 8.288 0 0 0 4.195 7.316l62.874 36.272-21.845 12.636a.819.819 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405v.256Zm179.466 41.695-63.08-36.63L161.73 77.86a.819.819 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.544 8.544 0 0 0-4.4-7.213Zm21.742-32.69-1.535-.922-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.716.716 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391v.205ZM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87-51.67 29.825a8.595 8.595 0 0 0-4.246 7.367l-.051 72.697Zm11.868-25.58 28.138-16.217 28.188 16.218v32.434l-28.086 16.218-28.188-16.218-.052-32.434Z" })
	}), Fb = (e) => /* @__PURE__ */ L("svg", {
		viewBox: "0 0 24 24",
		fill: "currentColor",
		fillRule: "evenodd",
		"aria-hidden": !0,
		...e,
		children: /* @__PURE__ */ L("path", {
			clipRule: "evenodd",
			d: "M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"
		})
	}), Ib = (e) => /* @__PURE__ */ R("svg", {
		viewBox: "0 0 1024 1024",
		fill: "currentColor",
		"aria-hidden": !0,
		...e,
		children: [/* @__PURE__ */ L("path", { d: "M395.479 633.828L735.91 381.105C752.599 368.715 776.454 373.548 784.406 392.792C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.277L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776 672.843 927.708 535.937 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" }), /* @__PURE__ */ L("path", { d: "M325.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19 86.9942 367.693 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339" })]
	}), Lb = (e) => /* @__PURE__ */ R("svg", {
		viewBox: "0 0 16 20",
		fill: "currentColor",
		"aria-hidden": !0,
		...e,
		children: [/* @__PURE__ */ L("path", {
			d: "M12 16H4V8H12V16Z",
			opacity: .4
		}), /* @__PURE__ */ L("path", { d: "M12 4H4V16H12V4ZM16 20H0V0H16V20Z" })]
	}), Rb = (e) => /* @__PURE__ */ L("svg", {
		viewBox: "50 30 326 366",
		fill: "currentColor",
		"aria-hidden": !0,
		...e,
		children: /* @__PURE__ */ L("path", { d: "M70 159.333V91.3471C70 88.3592 71.594 85.5983 74.1816 84.1044L133.043 50.1205C135.631 48.6265 138.819 48.6265 141.407 50.1205L200.269 84.1044C202.856 85.5983 204.45 88.3592 204.45 91.3471V126.068C204.708 137.606 210.806 148.734 221.531 154.926C232.256 161.117 244.942 160.834 255.063 155.289L285.132 137.929C287.719 136.435 290.907 136.435 293.495 137.929L352.357 171.913C354.944 173.406 356.538 176.167 356.538 179.155V247.123C356.538 250.111 354.944 252.872 352.357 254.366L293.495 288.35C290.907 289.844 287.719 289.844 285.132 288.35L255.306 271.13C245.146 265.456 232.344 265.117 221.534 271.358C210.809 277.55 204.711 288.678 204.453 300.215V334.926C204.453 337.914 202.859 340.675 200.271 342.169L141.41 376.153C138.822 377.647 135.634 377.647 133.046 376.153L74.1845 342.169C71.5969 340.675 70.0028 337.914 70.0028 334.926V266.959C70.0029 263.971 71.5969 261.21 74.1845 259.716L133.046 225.732C135.634 224.238 138.822 224.238 141.41 225.732L171.547 243.132C181.656 248.638 194.306 248.906 205.005 242.729C215.815 236.488 221.922 225.231 222.088 213.595C221.83 202.057 215.732 189.737 205.008 183.545C194.283 177.353 181.597 177.636 171.476 183.181L141.269 200.72C138.67 202.229 135.461 202.228 132.864 200.716L74.1576 166.562C71.5835 165.065 70 162.311 70 159.333Z" })
	}), zb = ({ className: e }) => /* @__PURE__ */ L("img", {
		alt: "",
		className: e,
		src: Pr
	}), Bb = ({ className: e }) => /* @__PURE__ */ L("img", {
		alt: "",
		className: e,
		src: Fr
	});
})), Hb, Ub = G((() => {
	Hb = "data:image/webp;base64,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";
})), Wb, Gb = G((() => {
	Wb = "data:image/webp;base64,UklGRs6SAABXRUJQVlA4IMKSAABwrwGdASpYAvgCPj0ejESiIaERTFTEIAPEtLd/9jKX71+ZgzyOe0wY8Qp+OfGmy6w/8Gfb3ENN1Fvr/08s6I/x5CVG8hgNItoD+9ZKB+qvrjfgBgy357yafX/2b+m/jT/e//N6t+Hnvf+6f4r+8/2X/4f6T8gfpr+D8H/1X7//gfQP+L/Vn6d/Xf8b/pP7d+5n5S/kP7r/Xf7p/xf7f+3Psr78v1/8sP8r8gX4r/GP61/Zf8R/t/7f+5/34/j/5T/M/tt4XWo/5P/Of4f2BfTL5J/d/7f/iP9d/eP3b+zj47+0/4P9m/6h//Pkn6i/1T/Bfs5/ev/1/y/0B/h38d/sP9e/yX+l/tX/+/5P3F/0/99/l/Jo+5f5z/Pf3/+3/+D+5/YD/IP5l/gv7L/of95/ef///3vr3/uv8f/nv/N/lv//71voT/W/4z/Pf+L/If///0/oN/Iv53/kP7X/j//D/g////+Pue/7/5//Qv9p//X+f/0ifq9/0/z//5ojG8cd9iL8l/Z5JH7PJI/Z5JH7PJHS704ip8E7nIqxptb9H9Y+a7AlpVbOoUWwxJGEPManZeJvYAKbwVglZ+3Pr8ehUbmOVidBSUzIwlh52IvyX9nkkdpCmex3DnfvKA/2tyQLVIIHNYfyqLJbpuesl4Sd8iBIJ34A05PLrOThgf1c7QZkECFOsgao2MafRddYTcII4wRLxUMv57f9h58ttFUQmu0BMKX9I6EM7R78Oc3icTcCue2lr3EM/pUJeFiJ9Hm8kj9nkkfs8akELBvNUtiSAvjBnYMUzKb3DsRfkv7PJI/Z5JH7PHH+IXHea+t6hvba4/uXtc8etBNa+LXHTIoYaBAd9UofNflY9ljb1V7TYfTFt+ba1hIPXIT8J58KAlfoiLh2IvyX9nkkfs8g61EYu7TFRjwF8VyPcyKGV7e+ek6gd7//UffC687H+rIaGr/dLoX++RpSeu+lCWuPjOGnYNmRo4XbIJAdCmxkwmBonAAMAhXmhXsJl5Mpjeyj7hKwiVrg3cyZK90noGu2MY8zyxSyRXoo6OfDG4/5Dv5QlOhYV2KS+rP/UkehMKNfzmi2ORFauACvJdffOhbeatta4IWF7mekdBtb8gAbjGV4vHWv3OwgqrAVlcp6LY5EUEy4rjQ4fMxieNhBkl/Z5JH7PJI/aPn6Ii4diL50uWqYp3WnLLig3xM2ZyD4/wPJTHc1fqfasDZGyGtpv3gfyu3NFO8IMPv3Ms8Dc4frlFdIRV/X3iMX42vBfrHIi4diL8l/Z5JH7PJIsJiMd6jI/7H24qTf/IWRTcwBnzy/sk9NOAqCJ0ARf7uI6AIv93EdAEX+7iOgCL/dxHU/rOHhf3gf0Dup2FeEvX4C4zluZH1PtWBsv7wPc5bmr9T7Po+CfJ0fzJaOPgcDykWQavQQtymNiV9HD7w+lUYpxhbZOi8wWa6ux6qXlmw/vZ1QHQqD9kzlk9YY2sVRqdkXDthk7IuHYpFjkNIbMxDSsrhkKl22C2vx65bvH60+TweIZ53EH9Zf3gf0YOYDCfTLc1fqfX1/EHnmhREM8+tcL2sAUGWeij+CSxwe2pyLon/5U3lefvpcMmBWoUnWplEjb76uQcX7gnoze7jaDV48rU4h7U4WQmBUmBxyis0twrwdxK1hk+9sv7wP6Zbmr9T7SQoTFJ24ugqjU2PYbD2cR6WZTuZ6R0G1wSz1P+8D+mW47h6yTC/u3+2twP6oEYCSPXkLOHhf3gf0y3JBfPmAq7ljn2U6pluaSPGID9wmEs87MtSUkGbT8+b/YnI4mbLz6GZ6F/X4diL8l/Z5IE/gR87TdekqYeXZeK61jzFuUmuYxZhYmaDo/6o3XonHkPbSuWkiEgWkfynWjBCvkBwKBM2DpOqak2pxEkNTNg7CmqS0lpLSWktJaUC+MxkC7IdNf2w22jeT5EBho2rNCo22TH3Vz+Djho/4urlOFPvNIdR2lDBygnpm6AT6ZBIYj8U5MBQ0DDY99jAQW7Pdnuz3Z3kjhKfpPikhL5F8i+QdM5yEEhGGem+Vfl5AeWNjuk7c8qPUvlMTZB+BAhMhi8Myb+Zy0OOJN8MGQBCoVeUbTWVuuL2ST1XkRtlr13ZgTmI0t1xTxihYQ73ystvOVXSTNStTjHGOMcY4xxjjHGOMcY6CmdhzWDxcYgMQGIDEBiAxAXMx/DCrx1468deOvHXjrx1468a/VpHtg91Sm4DTRa/Nb9zINyTtcFr/Vyh7S78MhFVGK97h3DuHcO4dw7h3Drf7S6NIZ2Mx6wklBFAzJmBueG6OTWKU8MnhZ7WOJ+mhxP29rvZCZ0xLiKhM6YlxFQmdMS5HXUBtQYUtEss6F4if0xC/TLpgN2lZqyDVVR/XS9aznN++H6n0y3NX6G9jz0WxyIuHVxSUZecadNzY3U+96bGSwv8pC9bpUfs8kj9nkkfs8kj9nkkgDQ4FBVrIzC5yE0xf7wP6ZbmrxiWwQ7mr9T7VgbKNlOZF3HEwGDEpvihGlM2y/kQ/pluav1Prg8fLrdQ1REYq/rOHhThyEGXAvvXO4cOnDK40EvHu5sxJbsT7jbYQKEX15iy8kPsiwPdLgT9MW+cfrJdTK3bm7F17TRnnYi/Jf2eSR+zyS0RxgENpVGmeXnwC7wNIaz7K3FVq6MnAdYkw2OJ8oXjpDwgTqcpsYppCO1qbhODIEE/cZDb853x0L7nZArqMxTJjEOODBQOnI5TkGTPB4tSGgi+HlHuWmxUtC2OGGf9BglHydDPD5C7o+k0Ak6WpZVh5OfnXz2WYntRlGd1dsPK3G0ZeA0X3/PPmx1FmzuctF9ISk0Ih3MiZytZIEPkO3C8JRlj4uXDG5NR56WOqmC7i1BVtbG0ZkueYPFlhQn6zwiWfQxhSJomiPkjSh6E8kx+fASYMrWCB5BnPZQm+GSC2BiWddmt1X9fvcbrvxUEtcKYuY3IuwMJq3s6DlEt4rD3bKyJEr1hR9T6Zbmr1fnsN7nBowwYAKzY7qsFHDX1cc4+GqZaE2/g4eF/eB/TLcdfin8tf1FvueNZNcGuDXBrg1wa4NcGuDXAsg1aK4NWevPXnrzzIrNlXAAIjt+zx0RFoMXEnhXHj32gl/CEdUAaEn0eWKTCmzfT/PbquDpDA8JaS2SUlpLSWktJYJyNpriLcH/VsI6ycoj6nDZnUQmW4P3T44C7zXjLi6pG8tp0N8PpRny1AojxwUsn1ITrOeNab+i4gkohPmTohTr1+/2ndliLvdwOWfZm4nXYvC/n/WVrL/6G4QdzZ/ylOtbndkJSjmk7Bw7eLv4Z1j+JPSfv5dn7dCNTsi4dipWpQefkYGIDFoqAxAYgVWirPEBcweRbTGv1PGSzJZksyWZLMiCsceZtTlJk+MTCPC/kQ/pluavtBfV6lh2xWBtVwN1HBHl8ZE1X6nxp7wllZmUE4HSzED1a6vS10nLquf+DO/XSb9YB6cI2QnNoo9eZNUg6ePeu+Nzl7OdQtsW8Y8Q+7JPyx26kW8CL8l/Z5JH6LtRXp0DdbymP3h6vZPYLj+zBj4ifRKSCnHaiGU1dq/FhRUITETT7oPapJVc5jl/Ijc/axGbmK7d40RJdN1FFfhqADfoiLh2I2fV89gvcQ4yB8ylWuRxkGklyvfTOkHNNWPyLfb+oBCAdVdykinRR6NOyEKA7fa2MVKZ4x3efpPAj/+gv/ALafraC5lUbOOwB3S4GWBAB58QYRTH1AgvxD5IxTw+WhXI+1g0V4Ryc+Uz2uiKpSoULaYsb2t04AcEuoo8m3hQPVi4I3QFLdBbC8VwQl5kFD3Xld0Ex76tE5sLXkuJHP3kkuOrthE0llOGhXo3+i0AEGPpg2XiXJ2H/VSntnm4lkSW4mN7plZHsN5l5wCQDmHHCVDDYX+p2mQMVij1wNrApZFRTYHqmMCkMmBVCDAaKngeWEc7dcnmUl4h+J1JEk4t15rZIsL1c6zf/REJ/pMVzslipZOnM98tFyEawdFaYDNtHdRkHnCQt4h431aSBl5qngFBTuGswLAISU6tM+kEJQOX4SAWjMVAjPJAZ+WFyWfRJL+EkM4liXpnJlnCR9Vq8l/PBmzftg4fBGa2YCr9CGXtnVfgnfYfZnQlvSo4eySJVMHORlnhL4S5c0t0Pbuxky71QJqVzO0FgJMgQBwToi/Gz0cojy6OZhVNV8MXqEdiCahrTCajgjuaudgyG8D+mI5adK7Sm2MgA36Ii4diL8l3SSXV1vUa0Kca22drZwF6Hfo1towzD/uuzG4J5wrjO5sePLycP2fOX8pEbH4TVHotw8OrNCmQ7WQX361yNIockj9nkhCHvMAHLlUmK+t9W980R76mQO7hjAKW7jc2MNoA+yJ4TEtU4hTAVAty/Fct9qan08Hl3st0IOByQZkRYiE21UQ4VWU+ZM6sln3FBayYEKD+nCGRlZ1vaBTl/e3eE7dUbfoiLh03DMTnXDvIVo9F3F50h6BsDOYM1QJQ/xtsLka8V1X1W5dPgsFexf9CQtU2405xRlQQFs65NrxpentQaWbA0oiUr+VymXqLo45f0aktcnrZqqkjjljkRcOxF+U9NfI8oB3wxm4R2F1XCdieQpDuRoPmAAAP7/ba696OsVlBpaEwgNvXlmPY8xL/ukBkOverXiabT03XMu/CZml9mgXlxB8geTYCnA02otRMBenuNkdV/0yXxhjElVw0aTFlDspISRJ8PCKFSP9k/QtXLMAIjvUl8zKw/ddwpr3tZDEHRcn/J9WwTfyiWp1UHpi+DpTs0r42J1JQhi7QH1XDI/D60Z2d6Mq2cGWTvtT8Wql7syT++J8EvlUmzSami5ePv56WrAT7Hi+u9vOPFPMSSpWEqM5MuRgSmL8yF0F7NhQs0D9/S3QsqgQQVc8t1r8AJ+BuHO11v6WYf1mjL7q20lDtLt1cRdgvz4BHslu8KW+fN0RzGCPWztEcRIdzcUbo82egYdH8HcfIRqWSRY2ZTeZiRgFRcpwZJ3TmBZtax+bmL6wlNoYJkVatI7lNUlp6OdXK+Da/JADvS5tojNFrvMDwiWcnXJ9We1dT97pYY1QahXyH7HQ8FWRu3tDFKFqOqKHe5KJnP3MwfJS+VMp+YR7fwVv1ZafRAnxwDtJu5i7ZUEhl587aLWWeguRNEhmKgi3QSj8HzlXTrQENpLIEK5N6yJOx16akuEU01tjg7T1cdSTdI9nIExvVcq+WA7b57foKeJFMg5mNntCdHbW9Tc6SAMN3+8un92NYiRrLJapOTfnYKtf339kNQcWBnoQmrch4ZL4Yta/k3zLD9k7Vs66uBsyp5TXiQ/0sBLDN90ohV2vrRC/ZenR8/KApyhtXT7pSiqxE8vYIJ3/GnEXmIXr1o/B7/Arepa+qlLgBJNnLpZzB9I4nMGfA5Ce9npV/06X7UjgTJnGK2sap/F6eNtjofUayt7AF7gmganCHB3Mqc4VpSBICWwlyIzzHw34tT6XkZssmzSbLCYs7ll/KsRM2b5K8ZsEBQ8Ui+e5eFwT1QVeRhe6/6mmYMpy+ig4LqdhDbtIQgIlzAGjXu6T8UJwHoDJ8frPL87vEPx51CQweJFWvbP93IE/3FTCUXbAkeTsy+AhWhVt2kN5cSgnTCOnLkw+MpiE4t6l558c0DvZiUBjEKm5H1gNmc5lZttnpIoZWUMPiMfpXg2yall/B3X2hXRwUoQUK4cl45ABqQQuodSUWn5xszQQdPevBSStXOb55YYLPCFH8knLy8aersPwpdR0Bn74uR5i8dVkAwgpf3LcFaYQC0rl0ZHtnRa0QFMrkf6Y5OEdwXyT6i7gGtbb/I+v1EmW5ZQY7GiWDeM2hVLgLLJxmKJFLNbvjlmVia57+6R2JK3R2pWkUSFD8vvwCG+lwh8lR5ZqNoJNzCeNTfZJxkZVDeBEL+lVLBGbsmQFqtqYHvZSn1QCHGaP4K7Pz+W0QJHpSJ2Ny8b80LSq/1m1aJrUr8epFz25h+jHbWjvBZqtuhgr7NYXflhrLec0SPhTuyVs+NjTKIT4evHlhalyyToua382V6r8wte5y7n+ApiHOQYk6/4U740M8xFe0mPwAkTj6/lRS1sxJibuicpj/EPOBazYDJ6Mm/aFeuqKoyWBSnB4ZviE0QooreGiwUnbU34Q9cnr6VZ109ysM+ybbV4Jx9H/ebAjK4ig7wrtQpfRXB1vCYO/PoZ9LuWDyk6f32cmxPqny7ULEa+dZs6hjbJT/xW50OOQZAZH9pADdihmOAk/Y79tAvfAXvjYABnKo9/iISqRE+dpM1JTJR5RUg6RBkJ2I4BTAFHEt7JbvpbnoJiw6/oqKuJ+YFu3eVt9JF1l+JZv9yE7b/uYyFXA6RgadXOkRLjD45CTFXnwQ925P/n725d5uAy2hqZggCkPzq480gkx0Epd/rTRh+hxLAB7YVtdCXXO646Oxtydy+auPARaXvLxlM7dbZyZibfSa0NWrazyvtOyJhozc5SppQ3JBwLsOI4ya3qgvrLFSvInJFkxccqD9ZA9gRdsPUGAjzt20NjDofGwv/B9pUyt4b/nEzesfz/zHK1TJez+a0Nfjc9MmDO9z1vYu6t3F6Jxqvc44bmClzXr8Vd82ymfBMNbJdOCgey4GLLvizEr0LpQ6ba0QP1J0xQkFTXkP61sqK287QUOpUFaEtkpeQgNkx2Wbp6dmnOGktu54pqeVFaTjKNWhF6Cwtnw6unKc2th+tC6ZwdvICA/0j2oNe+exxR4DX/buxXnUtBmWkcy44AxvMkxsfe+nvnzdUJ2BtO/kZWjPxfs98sg4nkd0R1LCZ1o2lH9dzZJH9iVJbJq/NgXY669tY6ZnvsKBy9VxuUsqIPHByZfsewnWDdd2QQsaJpmOwACYhsxr0+bIvSjYIfmiHrGInKLsWVChfLa5N7uBbLjSCv9P+gsvIjtfWmjgrDUGTCqQte7XhX8VzoN1mZALXlX4wQ0IpjcqE1l6vpeAvRdJtiQYQk0pE9teUiw6Svu93B7MnDD5KMd5gZEJ/CPlqiSJQFe2Mik31HqlhU52ph/KpYmb4CEqeg/T0qxjL94v66/jFDyjP0DPpGDkZJtrz3DW2s+1Wr0URTFJ+9qlk4KMLaq6qy+WSy/gOaisAkVLqAOCfs1YN9bArosUZ3nY3feDqo3EEG4SEnCVqTjk1+vL5ajo8FHYI8CxIeDxl9zHNGfkUVfwIAVD3deeLguEhGlelCpCcy3h+vZs/9oERbboUVrCMK5S5wK2gmpIaXDKociBWwEyaAMtgMMj7GYdOk3N4dx2UunUZ1Y0rEoyPL5KpnTMonZrmJD8we0P8/aONuLsT8/v9N8TuFza3mST8JRpEnQ6oY4ZYkCBSt7sWirrQAHqLf3tWQUF2QVikBar5dWLzWfgipAM0ycMP8OnNp8/+hKKYiE2Raolez4a+mxKi4S4REev6C8WkzPoodJxenX7UAEvnwt0vDQzzAf8YERzC+qmFqIMLPxEcZrZbcW/6AQngcyxw5TShjQK4vyv081P4TYofuAm/v6rbLFuBvu7gtI08Oh9QVBDdfkVLlbRVr/WYRfUGDlm28CWmcVkBF9LMcAbfM0QvmwvrD0hFr6YeBAroIPQdw0P0uKBH79qRa2yR4+DPV+mb98FazqCStXY2zf9AAAI1knEUsH4gcZ0YXrV7/dl20QbZmMtgcXxG8iBvovjVd4fn4I9hP1nOMefRSNem0ShFJVgyzLrnTgAAAB9LuXm4DMsRZOe7RLqvcrpyrFaX/YBeEDcfqkd2TtvIRExlpJ2ezHCBMBG7de9O6JbCBt79z0Ugki+jLv9er/V4Js0+HIPoTn3/h9ieAUIwJyYALJ35P/HOrzGbWpwfNl6SOZUuHNJHM9Mjz1dhUzTqsP7kDTlkxuhycJ1BfpbA8MLSTL6DOg3sY6wNuFwfGJhY9sOz4lVtr8l6fjgIWon38/oYan0f3034X/T8pB7eNtivyARda2BkHD7dERQXNEDWJ6hlHSujuyyV+Sq+AjODfvXXJmx+qAlh0SqffYJxzBKmVf9HPcVq6nOnh0HKWbwPb8ZnlA91jTc141jg2IwJOhGtF3CVUx+zB9V1Pu47YOHs+CguMSIFXvlANDnEaimIWrQiwUMRRngaqJ8NVzAltJWUT1gnM0ruF2Ez4pm2nbsrUb1rHFUnnrhhqMNnBOhBYkj+SoK7eVQR92iQhbyIpVlYm9UZLCYLHCzhcRuJcWGdFPkCmv1Auv7PUSRYA2h5KbmcAsfWouXt30TGqtv06b6KU9WbHh0mZLa8NJzYTiewW7sGIc5qfpzyNG2r3wLcQiNnD1/kqGRdavUgmxCAoTQjiyFx9hfz6cLKwOFkWVgyx6mEr4r1wSGeqvZmye16OO+vjVIwPfN3Y4yp01h3qRg2xQfgSJAR5Mjjj8MTG7JPcjUbQomIH4Bf+BWHF0kjZtTE1ohZCINXkDK25aEwtASqgUAu+ePDVs5tfl19VObTPbkWLOqE2G6MK36kqk9v6E2XHSO5OmQyOy4j0AZ4HGnFZDsbI9FoIgd7WZ6UOZdU71zcf3ktCKTGvMzq6tRmw1A4VjLM1U+VBODUgrEn4Xw/VA/lpZp4Jgjt5XpdHOyKsw5SKaJV+TDQK2lTCRCPdFvo72w002y7UV7vkkXW/Cla+LnZOW30iVoeDjydvDzEWlNckzeNpdVdqmQJtQNoZdmVSeWJUspQ7ycBT5+i/cOdd/b6NzS2fbhq97uTraaKEUfCNx8NF4uAXwRlqijsu0j1tW0ei3kTyD3ZduBT3s/Zr2y/EOobTnDl9YmH3uLXlDiz9P3wHgAADWGnsC39O7JEmslnYGGziFzKk6B0ABXpVo5p2OP7dAiZsG1aEOGxy1gLlMzRJqQCO3RO9dO0wVPsGIf6HZ7BRJP+B390/9uVEWZwAkPkWHCFBIeGcZeGbXYB5wXwx9YHIj1s8SYC0+fNG2Yilc4HXyK6mgVN9kzHJAUbwr1qgP/8HaEBlAFokQOM0ebQK2lneJVdChTG72GRbW2+aQmfyvWVth7WmnVczubbBOpCe92cICkD/Qe1X4o6gOSrIxHeeze3VNepGB1YX8jBJPx9TD0LKk+A44Rizj/siGbgh5ci6TVrCeuio6XAzu26x/QvlNAI4HWQdfAq+9gVk3o9SlST8K1DBkz7KFcrDKoLXGcOhN2dFme/HxSnUED9rCqOMA8Fh+CuA0Si24uO5wB6jB6xTYeZJo7GTifecJ4uxNwGaOLytR/nhDKOYW1atIJwPrQFzr1P+YZfYzMhvauWUgHo2vTAzbULYyS2amLF3oCmhjuqb8ipRC7sHH2OCKsrFkstf2Zq5FW8JTgA//rRU/qXguknnH8YvpmsbEKsXY+jcjrsb6SSfLDDt2nNyY88xmjIDK6WZ/3ouBRgUrSQClK1KUdujB/3F7FO27tfTMcGQM25UGVX6ljEqxPrbTQfaIvIZMgdsvIRhd4TaX4Q+4nBLywJTOk7+IyobOttA1o4hnQnoce1kgmwSKfg+G7ApkUvNeq7Xhdd8afe9CUNy77H3xHOMr8axcMt9/tWOxUQoVrpoySaRBy9hyFeLJ5Z3+28xvCn7x++ER0iRJGJ/mASVAcZEjJrXaA98Zq3OxFhH2ZIFe7GZDgzAHRqJwGs6Ih8YEuzmLZyuk892xdcN1f6MPiqtVbZ2KhP57L8CgTFEU2cYU6QTD+cQdYSkLG8gTMU8nZnqPp2dDJJXvgZfMrfXo+z5NYp0ts0QVoNUuEryse4Gc4btj1JWka4V7nJZo7BZDYR2A8RiISLbxZiQMNIPH5D4cRULqShUuLRoLfGikvRQObttb2+qe1TjWsCGD0mfz1mBqT3bU47fbGyXRBzoF5weRLkpooQ+ZZumSpV/UHrCN4QQ1GpEMY6ZIAeDt9bTTbhSiu4O8aCXGUZRLvr1Jek8vvkB6w4n01pawSzSxSHH4O2AmLWcqPX39zDA78WfD4NdZs093FDoKKF7X6FKyH4k7ylsL7Y5dDL4IBtQ3adsf2LZQqTUqolgbiZvxlHNzA6JtrxXlrUSg37hTeu1yirNiJnzRjLZeO/yIKYKO+z2AljES2lcLzFdLsF1RW2fak2Olrbc0Bw/RJPDoFFy/UG/1i78PJfP0vQjdpVfjLZ2pFDRFTY5ZO9y0vD9HeSoKMz5rSGhZGIysAQol7yQsUhK5btjaNCIIfxTILPAsdwQXUjXDguGlnXOr38mGSH29KnGartNtJOuASO283XBfZeuB+uBt4NTOxmaUDTn7Ld3JUkc9VBLuz5J3wYS5poEgHHyY1WJftlaHJzhrIcDhxlM8a6/Gvc/VSFuqqT7+CZ87KL1s+ur6Vh/2N+oI9YaLcGH3F1pq4gy3ME+X6arfAkpqOnjFF5WrJhXB35IbwMh+BHm5hcOk/kGUzKWR2nAOPjTgdd1RrqD6HzBGyn71Kd/3/ww9IrMcm+zNI6gZabycUUuZUPnIhkaqd5IRkdcsw7V9vk40dD3DEJb6TMGwJHM2/VbfShs8tHimdbpTS6U00OhnH/ZL+ttAX6gsL5zDeXGtK2COikRZfU1UxgLeeGZsszIrEevYNVrIc/MQ33i6ehRU1olSRo4/VBzgp0fiiyFsPd79dXn+Io5eIEvm3g0b9YLrgsMpEzscJf0NUrb3Zye7IWytJ+u3+hIah/IPAvvIeGJyyRuDkhHrE6raB8lluZGowWP/Pa1Yig7hVYm8mkcQoibo7bQgDMO9Y2f4MsfvEv3phDsKGmk4cp7OZycyrbFLIrgvC1nXn69kS+AJZEEfqwmeQeJQkdin8gLTSA3M/SfSq4Vsq7ZA3Nt6HA0DJml8q0Z3yTXWb6eX6iZyzRIAhmbSxAOgxb41L/jBrDStWyQD41muhpW2auy3E0KPvcQ8TN7ZE31qIDiMD9gPJypJm1+Af93+aL/Len4Yar3P4uvgZi5atPgJOGhgfMkxgjCXru9bZJx6xpp5Zxiu4th1o8T8BKgK+91YimdDoiTNfhZpMoDUCEjM2KdcFDrmxyh8UZzjukCTHuSgHQqj/nSZ7UXw13Y3SXMI2w/BeXL315pNDALJUu9gQA4XPjhLAigubqoi0sPQ6kRjAhp/R2uhi+JwaRGzS8R5mZ/4N6YfohdluAnmYeXEIRHu3X6YsaH9cnbCMKFdQ60Jh71WRxT1MO3XcWPZkERk7I3txSgMplorzUKu4Jl5YyQMK/8EEmMI1tuou2V1OPoGyCLphhgVTpN3mtmVrmhXrYYCHQVeNKcLh27qC91nHH9uiR/jO5AuHVJrL5ZfOn+VWKDru6qWeuphKl8NhO/38blEgc0a6lcCLvrsyMG6VgTuXIlRTsbD26dz7tqPxEZp8MSch+PXaRyJ8+pPgEqXHrFoB27dGE3em+eLTBUYIaGrsbzdZMl+FRLrF9SJHgRInBSoCThPNOJURsq31qA7uwjrDyVdtWeYUmbdTxlIF7wrNMWBnyrt5/MsRG4G2rr1kzKMKuS3MFWedAodM+ylpJVgT5nkiRjIrgOALbn2aBve91MnI4f5fyfQXYhz+Fw7qWHJHYbdhK0bGhx1UoGoxp+Unfw1i99Ox0eeJaNsyGzUQrdN29fPWc8DN7FMCczWZ5SnVFghhZdTss+zCOOMbm3zAiS6i2sHueZ4Bz4UNhmycQbFqKhbliq0DP4qlrUS7Z9Q6OylAQ2X7jQHCpf3GUZtliuiACeMKlaxOUyKcCaXqMSyfTPXWvPhxujrLKY3WSKjcwQ42HBo4G9yS4trkuAzuJ06j8l3SISAE9sqfwlnHo+oJo9lIhfeGDO1W2goAHZQZmmvwj/+jlASxwqV0tDtcPmeu58I845g96AcgxMul/b+HJZ/S5uFPAAZauvdt+1rP/7rTxA6vx3IppMG0ASTTk8G22kpAAGnId7A7DW4UrA9bnNg3GJsfQrLDERE6RC3RNTpCQXPgFdACBBGsUsxTcumjqFpDq8bdHnNGtLX4f47PJ0zQ1p+P36sPOGKh0dOdouoD4U2U78URaIVbIAIpWO/NKNQo+obgPXmXlJy8c7+CBG6TlbAJFAbfKvKi8AGpfn6NRELLf1RYzN32aE+JKOo+7mnyRCM9L+l5eCHgr4epfoei2x5DDVBowuGW9w0DPOr4OWCW0qrsJnIejrnGrY8vfotGOLn3Rz9p+cyYCfuMZLjtY9t+Gylx4A4QAfD2mtDtPK1MM+VUUjo0KZBgjhFnFSgHYdU/RY8eb7uOF2ulRySK3ZrJnMMqqMQVevFxT8wBZGKafZEY1RguGRIqjAghq/jfqXtwBtsVidqDMt9p4ElOXVHdONoE8KVSqXv3XG8PYalzrF2ei5iY06RpNMKN3JkbS8exp51fhhzLQl8TpQfR8Gbv3WJFgB248NnlrwJ0915FaTGDJCswAin60ndbaIlVPUhCe3IDj0jsGdzzwgzkAZwpSBOSVgEirEAr9FbJjOaw8ox7FZVRwv84b9EKkZqjEsMu4Y/dcJ0CcTAYL7MLo1MXaGOTSvFMDPZ7OtsflGjjKX9IFZfBlfEyWAdhiw1fX95ZWWfKN7wsP33Puj6hMGQbbJ48taBztdRxifyJYTTtrTgwcMLdoQ7w60abf3s4nYhr9ddHtgrS3Nn+SoiQkZldCEH0ht/4au8LtssVVOKjWngNq4lGhtBIZfYC/OVfJgbhK129FgzvKHn1k40BRBttj2NYGhZSKvh7viaxd69THS2j4Kk+AThvx0oiqsPek1CdGiyn/umrawV1mIvLlMnHkAOjFp4snPC9lBJuiGzP08O/JN21+Ot/gSrB9KoHlht1am2keGk9C/HI+T+71ys9HkGfXCbvMgFV+HjiRz/GMpP3RNlpohK3QAAAAFFOCQQCYId5JZK/+sTHjLPhYDidgPw1BEWq7iOFQavfovSrFj4/yTCg842d63RFKD0Nmebl8neX93CPRCooNrfSbAZNyyn+SmbSkiSGeLBb+E2IlaXnqC/UVG1b1UDc3h8GIp4ALU+ujC1+55gmTOMQiuxu0RspV9xPxC5JHGSZ5AvhVOmDzEBwKFJEwUMx5E0JinP+2E+LmK22hJcaLDYPn4M6pzPUWwE+UJBQrlcauYV5NmxG9SpgphmtR7s+vfW6iQtglRJ8JdLRtRjnxFO4sRvYptQCPjvTGJSD60kqU43YL9pnOERq0W8ETQsh1YNwYsuAABnzmTAVgop7wtvWGSQL2TAbyH5vppw/b8kNmGycAAT62E6varQ0ekZAucpcEznoptXHwTmRUMJk/e15mmM1JHaE0JdonkaMDRfHTkna9kGAw/Gn4Mwq4jNL4R7+LXXsGZkmEepWMVYmgcojEDfE0WydVtzEpmoTsfA9Wu3QbclM5uP8BER9Cp+1KJOhChedAm2tbHARUiPz7UpYmcWCRZ1n+7inY1HxkSS4kf8t/syTbJ4tMyfkWoFWax8TA1rL/4F1Dk12ZN06McNYoP57wq91vrJvqbQiyTDmcGrKDK/orP2aVLL0PeFcQikY1S4wHDgpiPI4uXFFdB3KGBBALwkcVKSmizxhObqp+JIl4jDJU9DYve/iKk56bs8RTbgKNfguzaqRgzhM1ZZqxGVBFQ9fdsO1z3f8GlwP8D5QnfiHMiDdOgnYX4q/a3KkxoY31eryVX7U7+DQjV8HGZzZo7CbMElmWU+A817Ow4uSc3iQNTb8S6/spgi7+ZBU7RA0WN6gqfNwSHz1mZiIXBjFzTxXM1ISgIEohL7HDnGe13pdNHtUprthb42K/FNxCKQTaZQgPxwq16uU4/mwd6YhCDxajDGv10wC1/k2u01KfcCFIowesGhvxY6DzY6D/eycl1hvHgdY7Vc/nO++2se+/XXBiOdVCLAqEYwHtto54ks6PwXJBdKYXYAA2UYQp0+xhmdw2XBdBm/C2wn4z/8kXDViCSsSQg+fnLL1Spm29gGd0TqGDRoCnZV5J8WyDcpgzUkx1dffqfmsG9jf0m/9D7RztwyZVD5V0I3ND0qlU9ZuOSkDYdiWz3RdSS3zpb1SoiZJ5skqvyaKyNlolnQriil3DO8jQQlxn+87x+J7VwarbsW78WpWg+nAlXgq+nMdoWTOy6ROs4spHl7twhh9R87TwfRLtyQAWYSicHVlX958BXXanSMz/X+AiZHqPdAW9N4BcSRuqQOE31mVcY7C4N0S+ZFR6bwGVq2FrrM9kQHVwH3+R0HY3W4pg+1Bb117U3kSZVUgafqW+7u0tO/cvrCXJpnM/wdVtBkQ2nMRYTd/DiV08vrks38JRUKYIvr7a+lqDDL2mvdLVGJcigtRClim1Wb14wj7hFsetjnCikIOyZjniuFbBqfFwGIIB30gmIx6XQ/iz+Vmo4bhyv9C82rtJISwgRrvW6SrYERZzNG27ZQfFa+HsCFIy6JD8pdjEwkf9Pv/yUtrrPKeeOdpWmcwC4xZKv7sluo89tvJ7un7DwVzTLgHWou+P4MTd7JlBkzRShNWQAK96OSc97jUu/dYCv21flLHIzw2c7fncGO94aEQZprkpV/vACLYxc4fy9/Arsgy6cddjMHFHrqcOcor5tVz48rmEbLLi7tfTjj5FHtcxtw5Ifthy1rwhq/l6GK+zrQeZrIDVQ8UphWAF2QUtR4CdltRLTb+ZTbrjuOaSBuyzHSG8Gw9dZTZJLtgsrCW5Ol5Uhpf6UqA1qVbDyZuhAWtJBysXPyBwCxcMX4csr7rlpj9u8hgfQMvcYDlLRrP9sSZNeQzuLolYTNLFSRcuXMYEyMMdFaFqrs7pCRrmDteEu3IWUsBUV8bgAKKFs6YWq3NvRxO0WY6F8UpjUXd6xj+F83J02t/u+2sVBmx8Hi72pMAa2WphGjfaJ+wrh6kBd6wM6KMwtLyDfIFSsxSOuYkBdlhR+ARSOjue+H3+UjBLweAZO4onAeFXbV7m8C5a2R0rv4BhBifOngIitvV8EriOnKwMpfNar8LZvhCt9+2S9WU1L4Xag5adPTVxaaW7FVEtP5M7R+KeBZMgDULbQYQV0XJARAQIZbwJObl4QIun2jkMVbzA5vq3izkxuF5498pKkGoXdhXRdsOUiPWbV18c3efnbv/2HAd4aTerDJm583y3K55GpP6OIwAt43QgDobTu7RggV4NReVZ+P1oUefoJPdFQjTX6R9BrjDAJXDI7MvFbf/hCxf3l3aEIU1lT7/n+BhRRsYRzBbHyVHndhBr85hDE0y0Axx8+O/PZe+EKl2sS8NS0bEDSvbI2mysbL+Vj4Zl7OeHeQ/atQk6TtLfnXiI6sAEWmZcnme2lUdFrrRb36ckZx+SOD5pWV3rSWblaZ5uvTY6ZIo55pMcCVJnA7fnkupdwGBBUo2fnvfwbgo3Xpbg+Au8yayX510NgRWqLnUHo0pyOn7q/DCEeK3BwGm2NTaIty22sFqgP0u7uspXeoGaCKStuSRa/dspO7G5lxnrMUjO/nDx7b4yFdXUhzT9SBZjR+raZK3+JfyJ9oCUeBPbBVtJMXYhwhBhowxTWoQJpOsoT1nk0+PU4OpQ4CTQQ5QpFtEE1zzE/FxdVqLpitKa3F5x7FuQ+j9MHnyfZ8VOyCwXuP7o733I6WsiH8ZjOqFXiOnNFBbOO5zgyv4ddzprX6EVF2AhOF6/F9hJrbS6hE5eZUd2UDRgn4AjpkQ45upPAA//xnTru9ibkUoF4eIbMfr5IEKwxTpj32WaoUBEZsoJRPWl85ByUgt9IqMPAaX0BrxHF+8eSCSxHdMBxQik72ScUNR6fJFYhPJ19eUSZfMtB9h4GqmkQvRuRa2wooM+A8JozY1pz8SxJeAyWv9VBXZNL3hSCxNTGBt9SFK4rYwtKxb/lfmmYTPaklcsQ7sBxwKJYODYAW8hHCXP4+GKE+MEZ4LV6PYSARZtGT5F5cBXwAd6/cdS/KK7woH+vaP/B2NiCU4QrsOtiq2OJUZhVIJIuhbqz5HkNaJvmmcNnQUPDANeTSOPEFfG6+7T9KXk18IAuHxJ9zsqw1Ne4BgR2E5+48TnVNDHkUlcc9oCx4FiNjgfwaV3jB3CbfQQEq5J0PlV8eyCP2prGhk1CrUp3TdXW/rTSeJXzpGQlkKylDSl/nfD+1AFzlXyGBx0kR7aN59mc8RFSOuT9LgiKKHjbYxfEyWVI+ujGEUGzI8PL4Bi5URrbhTftb1y7aKQkclwSmxtgmw9eWwbG3k7qj6sNUJ3JxltnldCiipzARN8UUVUDNBFJW3JIrejzYcPQ9A4kkr0Mc7MuJIfg6tuzkqIv+dkIivKeWJWcTMGkvq24okuNE5ICod/Vww+aZOg1PLoIAMWnlkSAHwCuOpxOo07sWzT9F4HAlwT6yyd+M1Wu8pXBIO20DI7ZmSsXjX2f8LmdO+tJRVgwTIFXK1EmD8D7p83N3UgGsg+T+ux5NIwDdvl+afP0cxi87YihQ7X6uGki3Fm0SPDiq/H0GbXzpjakeAAw0M4Z41DEwCkIewFiSdpyTfYsfjCizm+AygAAAEMSgQgJH1pOyKtZJ8ko2QFTCQCu4RXY9csClg+KgZePlwwGYABiClXG3/sKTA7oEbjMK3iZwNXLWBp/lY/CS6O+n/z9Mw+J+LysXxlMamJu/7dtRMZA4XSAj+Mn0YqmGMxESCrEGAAACvvQoBvc1FS6ogJumDKsA8j7YDCKtUc/tdLAygoVs1PCA1OPU4F0Ed+7IjDWIU/fURD8xLbgpNR8g3vswTnw4XMyLIGRCHDGPJA/tZHvg404RXz515rk6s9cRSQeGnyxCYPpxCdC0ByR4Uan0ewIBTftP8eGdmOw+Ba8T6BI4+ymnqs1Qik+/N8XhuxxZNc9yQqcrm1WWvFfk/dolJukQjPXWQ7YmTSZZvid0QyMgF9wtzQyUgrX0QiL1R5JHd0sazY+n1t1r64V89D/ziHQxWzd5WiOW6h0B0ph5fvaFZR1XYoKhhLa5/4TIxYpNP6L/jzfohxHNNSnTQXZjaqHQj05m4HPrd+mUk2JHQZgDK3fLgFKLv5Jxk0z5PJoVJtsk8CDB1u17pkWdYcS4YqP63LuWhw7sy06PPDGdrxSPOJDoUGRZL5mDsvSUjLyhNwn+zK3sgH8J7+dQgk4KFx3dFuSfrEyYj4aP5M6bIEzMw+vuQ9ckxHJsFaZq6YBh2eylANdWLM0Zz6C20QUs7oEEKSH+mLwQabnniLyBzh8D0+CUe4rgc7csvnNyxkgEaeINWmk5+IPIqGQORe1PoHJIpqPIa4ACdUmX/0EXUjkNzSy0ff2UjGjbKrH0nD4cJyDhBSyYNct69nMouS+AGLQp1PJ10Nqjr/R9zc4zVkQHzmrS44n8HSqlzu4qPUN/3up1peChE7crYf4/gDoEzgQKE8wzcn49Lc3GbJEkg6L8LN9VyhnTUt504ZuG0ELaljurGSahmji97MDJDtH+gVNStAr/N2Qhc0sGHXOBKEMYWi5joTOjWeW9/0G5NszZI96XO2pKFKQX+JUb3tdNYT1AHwYZwu86spslPz0xJmcoRrQacEV/OXns5AJuNaU9mT6Pb2Qm9FNdUeQj5mbHOHTO0z94deQVOfM3IXI0sivgEeEC9hTJlTSoRUlhO9W8aVxygyHrm27bElPThi/tCo6rfOTSTCecxeZK+hJhBTfenopHKcUBGcyZTyziQ3edpMF2XgmhWVRjC5cG5tl6T9AB9DpmRWVw3wGTCPr1J2Co9uWaZSgbKr/jfcyqiyaJA0ZEZeY72DEv6V0CQzHxnk5cR6Q3ktrxDqi96kgPLQzR6OU4k2WKUDRHpQ9PLeSC2phVxXjc4ROnoBUmB0d+dXYvNYWHPZDxahQOBKIdTreikQeeH3LH6HlrkWvuBN+OB71KPVsum2lPskLUSCwvS7U+FPnX6Bf0hNv6SAAOBPMimMyJB0tFVDRlSSwQ3jL8/UUNWLKT7YEmr2h8lrfq0nbgwRkfqIJY3Xl2hkrwr+ViV4RdJPimnY4JqWL/ughElmHys1xrum7P6Bq/xfGBWS6bayRvS+V0kvgxd6nLwgAQdPMjQaPWsbqo9kLD3HuXrghy09DmA65p1MAKDvSjG3d4SjSp4PpmMDft/QpDQbUFYi/G5EdDC0Rvikh4m2a6efvU50u80yJh2/WWmI3nho8+jbV6EqmoQ+OPtVB+lQOGesg+ziCnF+QBzfnPXj9fFbH84Ufzc7FJunULI6Sm7erCBUHGKgnHF5eoj4v4i1R2MeidCkyB74ZFzd2qQzSWB5AFIrC7uiKlat2Gu/Ns5Isymgc+sWQGm//riXDnS5p+0v1IUB0QVdRGoa641zgPLuE2Ib+K1HH3Rmn865yEFmMdFMJgdpnpvu2vG/xkNo7IyyRy4QBLtVdRQnTvwCDmwwyKfCQABvFWgL06gWgDLkzhiPCcwHRd1IMThwFn06JMuhXf0Sonw8OlolH4yWZSoaLios1cwgldbGDck6ElgsQQy3//iL6Z2fcDWX+NrvI3cX+HyyYJLHzPjCfMGncMoEC6o4Cs2le7Bx2xpgNTvvaIzr1QA6hcpdDJZI6E3jutVrGKnE02Jva61Iaj/igsaEEL46LIwFwq9MFN8ntz+QLa4r5JRbUyQrB2QCveQrTqOEOwXnxuv8kOMJk3k0nmH6KOtCrUJbFOTiHfEN1x0Ru3iImBrfQq+3uJ0KeHNva+6nLMYdQ07hprvSAuHebqJz1J/GvwpZgmPnrXDSz1mlrVY/l4BTFcvz/lg3as3ttGoeOGB39ZvbaNQ8cMDv6ze20ah44YMMWM79StLNoClMAi/7F4PvakZqvZyPKY1BnN9UhiYRI36eU/73CxCfFeA8YlljFu5CCpYbtvd1/3+5VdXbvglLQA/A0g0ORc40Jd94b8KJ+ecvGObWPfJdQwF/AVLWBaY/+I1lEvkVHFYkNCM7jLG70JcCd3grvh1N4orZLu9A960xLfgDGOFtYE9He90Gf3v6Ij9sqgPA6xzDXhKlrEaQ4CW5y+u7LmwOWGXGtSiIFGzjnsm3DER+GzNhOG90IxCkPr/qJrghebnvPLk4nVJ5Aue59VQ3vZyEmsXbvpY4JIydL56g7XpZC6zbt8NOQ3up/a/vZahVHfjcflfBHgrDm1qTzmDEY0uce0f9kC5pH+OTv25lU4JxNM1MnjFuYqnJdVjpzqaJYgUWUvy4zvBiROGP92sM6a2DB49ZgigdTHwjkawzIT748SkEeUCy9um4GbpVz8N6XUZdlSQjFFM0XkLSBSZ1bySI2t12OpbgofPAQk1MYCNkYuWUFoXonNBuy7Vv6h/GXM9qtoeasQxBTSslNeccOnT9f4B5EiQvgmTnp/KpqxaWopRtIeOfUvoYZJufIX2guW7Mp7PyfvPYym/AZigGhjUYeU8e66nLW1lGGpuGkj5MZpusJeOgEQQ6Gosc4vq0vqyBfxKwzpVVsHt0ivuIWXJSnByd0G8vlGPldWf9bvO0zZu3CYY5e9w/PA/Hod7YKXI7vr4R9TYveNTb08R8CuV5YNpjEueMibUhxnHQ4Uhoe7pqf+CDQOBbpoxvw9dGOTX1UFNZ9pHBDqV7eBSKsiMryJXU3EMfCf754N1Y9oJt5LiwTPqgZwmc7CZv11y6jb0xqdGQUMfcWZqsoF5El/+ogHo3LX5nZVsdh32vtgZbS49lf1h0XtfFDE6KISgRlzYpWscjSDvAiaClmV8uxNFu6K/5a/6IJEonoNckR8MuVU7A2CbYuZpsaE4VB8dgVzCTosTJ8Y3bI6d9Ko5+pN8A/0Tx5cDr8wppiNbc7FWjtsEa8FGORcALc4hqE9YzhkCInkRO9Vfr2g6RtmsUbRogPVU7ZKm99UgR+OOBxn/yTNdjZIths0u767ZWhud1rfuZHz5Puyfh8wofdnWa/rKNlHJQIvB0cV4jxyvfD/Otxk3c9UOOE4nW2ZbsFiCeZoz1lhhIELN2mwitAOoAjSxn1UnYQIiFX/thPpVLX6lvyFEgRNEzIq+EPvE2nuQY/BR3nL7ozi2bvzYXOlHPu3nyGAfoDTMdW64FrWOk+UWjcwaNkQ5VY8GW5bCzgKnrPFbwUXTki/lq12LmMCLvYme4W4gM7IMU0+1Upv0EZaJzw6NMHygVT7s2+5M7FVHCR/G+vctRVWf5CDVn7+1IzJ0tizFzf0fhwDptCaYlecyE47B+TzpjAamlmgXwmskIoCuLv0pAI+ueaGlPmbmuB0kxM4BS3GHurIJpaNJvMHUeAe+6lRnV5UHIIfbZ4BXzQw1LJJ7Gs/dSvxvrjv5YIrXqmK2IbBRH/sMXbMEqkRB+RJugydgIYOYGy5e63TadMXgruvysDqcdS32pihKbqTesBgMPmdztdwFFlGyBMc4Szsa/z47fbIIZp9qgowp8r/z+JTTfzu5yRTH98T+QUWkJvpvTR22cwlGUNtluEJhny90yLM5I8HtnYoSLG3SFCApiTMShgd4RHkUWwnyin/s61yxWRRHNNlOAms2UpMG545VBmX+poX5vUrv9P6DCCpxOZW6cjAA6p4cmuJUFO/vFk6Duh32krKR3dRigJO/YFWxG30R0CPHdj4gHGZR1mYrLNgharJw6ZFZyWGkrG9doz9BcqKQuhm3hviWZdnryWY3+3bOlghgCGZgjGpiG/FmSqPh6CppW4b1zN9M6VDHv/cRhVWsJa9BatcI0nn0iFcAAAAAIglKfkAuO1G7ybK+ffcB15Jzb2UMRWEmjETcq2xnhTZhzGMwJIUxplKfQcoLBPs91AQ8VEn+8LBslcSWN/lI/xLH/77E9/iMwFO3V1OUfLYjEIFgKrmnMfW7qnqEdhfFPprvSBAKJLX7gPVxLJCCteKJke9zzTFJsMMoZd5UYmoHrtYiogeS3W55WQAE7GfEXQ+92M+IradDCBFKAFyAuQFyAuQFyAuQFyAuQFyAuQFyAuQFyAuQFyAuQFyAuQFyAx6oVBKXQNszVKCTiB5VnEDikJ3tEK76Nqicc7lkZNFnoJv5m3dywSgB5wpaq6nC7wv09GwHjaPLZNYG0OXsNiihqXC8dfkoYQWBhlFhzxq0T4SB87Dun9dlOr3nHGSpTjNWYAUYVHXQwE6UKrijeynsU5sMFQnESk/+wPczLV6Oj38bwHSZ0MRZLx+8m+c9Fh6id/FTSvPgGnMcowDqIxARVXx8ndWXbmEiolG2p9uTRnpWYhrPojBCdIJ3dei82nOboz6xk+sXqndyWciBaWgvOXVubvVF2Zu/oNa2cbnuRg/o6yWivGMGmtczIBOOgcG09QGHkxViTeIcVuA0q7X5njerdjaXpb1UGel+PqwP1UtVNumBqyhkjIilHqcOnAUQAG3YNkMK5jGa5xOYjKEGkBqmjt6YC8lCWSc9HNqDj0M/AteQXLgD6lublT2GKSs0U5EK1iZKDhxuYw5i8hrX0csXIj6E82oJ8Gx/XIEt49EDM4RfoQiT/HmnFBaZTzwVtC7y1QakN5tN6VKs98iBF3NipBf6C85dW5u9UXZm7pfGQPtkLQDBE5skAAAAFjLAAAAzLG2oxR807DvwuSTzPoHtRLCl0lhdIaEcRUyFIgB237IYRGEoXV8g70NWL1QGRkDerit/vWKMXRuHdjOMxD/qX1GmfWjUHo9opu49JTa+XjYwEa7z/Iw2VWOHgVvID0OKtBz1oDBOMBYsdFv1k7m1+haB20BftMcaCrOZMEMNpKD2JdztzcblvOUSDvLYz0AXHMrS0TWADqwD8eMSbvPLukDs76pSgGkq89Gix9b3uJPXkKXRPRAxlH8nDfi8k41Xb9s4/v5h4hl0VDyzdi4qttM9gKQpKnbEhvt/jkusTCWgAv7SwP/KWD7HjLIVNYFNFSCPB4qFoWV2xTo2lmE5hwjKsy6iGeib7hxsxsk7u1TZuxYdabNNZcm+ORWFfpuq6LEn0oTsKxO0SBL4YwlOnzPN9LWu6PbCLJzSbRuo4HP/jKWQnt636NaLiN5Egxr3j67k2lTX/H1QRJ/rh6LdQ5Ybkbu6NP1mDTnoAy2F/LyanpwKeZJ1ph9qeD4VPB7L3ec0J4djdBwIdsGH2s/4Nh75Dp3krMh8T4FIxQxCdkQMSMTD40v8NUejgaq9ibEtHlomAEOjNBOJOLh3lSJHLoQhFkguHk5ONSnzxmSnVEwoDOcA9G1tDHEy4HV/mPuCrDEWRj+qBf2gUjGRg3txgqSFXlgQkNst3RmVmK5ycDACMMt+QHuAFARunf2AtTtHUvDRPO/y5HH/fwMzmXKSL5I1NYgIEkX5i7FgKsniiioegWCpqf6RuyGPAJXoYJCRs0YAuaq1kear0r1CTYgJBhcRE+Nde1gAGL+YdQC+f2Rg/FfXtoPDZuD4oxtOJGL6CGEkQsWa0jMtdgkIMhoRirfi0by8viC8lJIu7C6/EFpVFEsgU5mpFvYK9kogAAA0Di/lHEMWUFoBHYk0YMAM4BHQl5NwDtngzro32Xv08w6dBYrUBmfcbSbrkQTxWTgPP3jQg2ONZHQftGLut2gwRV5EcXLVzP+/EJA0D/n5g3T7APNIYVH9qTOWjTaig34E6NyZ1lN1EWWnzC4S47haS7Pj33+GDhpmQm1Xje81JdoD/g5rLFNL9PR6ywqSub1JvBZ3qeXGpxxFwNgK+htAI3XgsR8RFBQ9RtSpcIXcZjvqQbiHONqdg9TEVSPJfJcRs9IZ0JDAeFU7rDFY1EnjVgZZbHdwgwAA2xJtef+O3/JxpYEbriNvO1ZQkwKc6Q6OaWg4cVbJiuixhn5B0dN/XFLEyTbYvhpJklANO+19/1XzlaXG5XRA/7DFNiHxURmTn5WTRSR950hW1wkIJ0Sx5tep1G93g4sKoq1SDImt48oK81yPf1qDBuhbtZC9s4DaApSHfQHrtw6RYSLJYSe8GloQcCF9xPg318ZHP7nEyiF/e+p39ZhmxUYHGAuzLahvWQ6R7lClqkLoDhhhpVY369gdz3RS1yp/ywRz3NgHfdywYSIPF5ualCqrf8TXn68/U8oKEWgnBZjTusA2aWmPGF0NNr1ZPrOHW8hy7CmO97qBTZeVi2/kVLylu9R8FkowZlXoakvt235EXUpQgYTQBdQ9Oa+ZsJMK/4qa9ZWNqV9eD6Nm2PINsB+NLOhQeMcFg1DQH+4y7oNvfDgflQkj7q8Uqon3BBfC/sLc6Rx55XeiQJOK5bPYTCDhf9Q9KKuOs6XxwTk5RrdjhwZ2ViPrrsOmQswSKPoJpGyDGhj4o5k8soLE+c/iyx3zoOM1JkQcYzDpIRFCO8ASu1MRvn0Qj5EwmHYSC71NyKE/zRDyD+7QdzVSWQrrJwc8iu7dYJ4xX/WtE/42nvTJmU2NQuYRP4fKuBrCnEHqXcDaaXE+NyEGm2ltxC8x+A0Xfk6GMLxVcsYiEpsTgYKfONvx0A1U6NmCoD07c1/+eSNi5OY2eR0YJr1pXh/cc3zP/MyJlom6Gyly6VAWvwuxbLd2prZJb8jmF1DDj9YjK9DPGmjOSAzfTnjD6r1h1vkYpgvyrGD0HnZPsjspMafNcBu+TvMiAAJ1SLpVoIMEXn0DrS0JUKcY1u8fyPWJLSqiobUBaa0i1WX/Z3gUa8hnUd2bpamVhi3hSJETVqgnHUj44gdIexU3RIg9NLycJS7DjxfI4bYQptv50AJhcp0pha2iYczkYeppXNJ5x4R8POYjS0cgWvfSguBwFJ5hjwEb9Y8LWioB5glRMsvkXuYG3ChTyq2ddBNHOwBKiGzBC8Urdm3xi/WUEPHLnwZpUfAybZzSyvFTl1ou2uMqsToyGvRwPd+R1Iq7qjbbWIo7iGIKL8VVP3UJ36S+M6fZY6/5tV4LX/94A7gcjVF6YiANr751m/IgDxklvmzb8d/LWzbcuvO0kWRbzoJZLH3KA8PXI/OhoygiHQ0lUtP4vLA2OvHo7SEEvip4SHxrrdU/7xo2HOAuPEzbTdLsrFSJQRbPVrtL64BXD+/XGKFB1gODchlQwxYdja23iGPx1y6VKH1uWGqjLfjVN1e+BZ2AtR6Ah8DG6py61XS7xICNKY7SU/EZC68drfap0luPT/jNUEo1+Ja/YQjUoB3vkgUhTzuQa98AAA0snGEXEpMdb1ONLuiQmW4Ugdq2Dvr2wSfya6nXqIO/vs91YGDv0dW+OHmE1Rm10e5rTyTyFkMOO6Sz3X30S8Dq5ux/ueFxagLhoOT5Z/3YDYxPmGsCFbZivyce7z/2hvaM57Wc4Ba5Kwsuby37pFGdQnB5uZVlmO2pNUOqZLpI/boQl8bERg1XVsn9F+OYB1aq7BfBUB/NL3P7Pc6EwIem+WY9ejtg4W91Hmu4FCP5eJhY9mw4H5HXX0vjrHvwsl1k0Rvw6rhEUeclDD5vv9rx1kgZjIdL2J9ZgSbzDZBSE3LnnWc9vkovSH3SswXmkAxtSAbchC1ouV4eWm/4KJDAePP4oAFYauYZifwkFROwQhwOvxUr1NwAGRVpg9IFlrxx74V0bikIexu3/8njq9Tu3mx2TKpq/7zqX9UNB8Cz0RWjiTqfSNfPgRpEpWY3rYn9hk8bgeRPW2yMFYvsAv3ICJcvGR1V7OUubEhw5pv6GIMq8D+QpC16qhEeTxUJGYyTGAsRAlSiY1/Ao5L5Yr8/Jnrxs4R1RqxGPvSawA+U0l94BohL6xHczqx/FfYI4nifRNnplWkmSFvLFULkNk/ts8j9/FGI9IvztXKsSEWoF2cgxa6TWnEVcfmr9ver+bkxvfzJZM8FEFp8ShBf241AAiDk9BSVDsKLyzZR41I0Jca+sQ1gbwvGdIaeN7pIAmvTchJTU6ihzK0nj0I0kMTzwcxfT+j3NN+a+By+lr/UOpk2GWsUQ962F0/Bac6vqF2qIklUoSV9/ANh2zZV33Y9lBePSV+c341vITMr6EfSDdMEM1Sflkk9f3SRlIwnxYIU2GFK1qvpkKXhr/dOo+si8UTEufcWFRYd1uKQBuFNaq56Ycrzw8gtmYfOYjGoqu3winArdS2AA86Z5hsYcIj47JeActryJeV0nkKjZS8R3NnS7S8Zs2O3gC2pb+6RC5rtQUspiI1VinBcglcZRWdxt5ZNNMezDUa1WKUUy41ARpLPhZJLWlL9frP2FznLOhTPNTCZU7Y4BhADlPxZjv/jJ8DEz1loz8PTrs+s3w2dFBxX8gmUrUCZPIm6GzQNoTT5jCAke3zJRiyaUhBuep79bajjzx0Jj61FGcp7QnXB050kvS2sg5bNbXzcrguCW06bBOemnmycwt0Jewpvw0QpRYBQbc2tFFbG+OWQ7Qalzi3eCuw0qEk0OLR7IFMhw2P8mW7zVkE7AbLKtVL7WoSoGS3KUA19h4y8Ql2gTrZZubTJFjmWr6SwDJtmw7A9f1iIcpjDsy4BIG3yCrSBZrLe+YAanBYc+OYWZ79NhgLVl2TUrrIVGDZFvEK2xne4/rNCwcvmgQ8QGSdiY+KGl4OUVU/sBD3gjymfzzaEtBPd4t2O4K7keMzpcPp/QyTRZAo3qHBmMlS/GVIA6foNrNuhLGvfplVyQa1msPGiAMAQ+GcdeK/sZwatOMVF8pcqpQw8tPszlv7tHB7+A+i56h9uwiHNk5kRjuIvYWYhD5i8XjUJm9U3K+ATqU1YOYN+r0RJrv5NaNAKW5vFEjfZGTE9hrshmW3eT7cLqyxvWnlY1tHaM7eaYi/aI2Wo8+F6ISAq5VL6J9TYpX8aezt0y8AK2w1WCRZDmxBUZy7uRdsdHMUC2BtZae7WPwpKSodtvswk3cqBh+slPWTKCTEt86/g3AD1g5aAN/c7uySrqMURmhlf14HsIMZgB23LiuGXnyKODAGRrUoQOZLdDMgAVcgUOkJiiyNCwflXJPlWhF1HYEAof/W9e1PzJ1uWHIIBseicSmTb4HtnjSfhJSsCehYHHgPUPyDN+APIec+cmbM49+mZcyUksDl7GLGTo048igCr45RI4eOoYgtrzsWZBiSzvHfdnGMmnE0XqxNaSxYlPWuV46v1+m5EVRXpeu38B5LZTbXh4O1LA6aDYtPvvX/wsrmt6dLiw7h8UoyQGHzKv0X3FNumr91kFQ2v3fMgss/jmwcnmtGR+p9EmeSJp1XQxgSt9vHLpYumXJG7pdDEXz6hP18K85PTNWpsi8G/6a8NLnDOq39F/uAqjAqPGM+0bf2C5mFNG5gqYnJGjnYhPmYBgwkgE7nZQBWdw6z+vQ0M/iwbnkS0nW25OOrZw5t5sny55blU3vkLq5Hc2XewBiw+G1Xl/Bfm04GGYnuiy4WD0dWv6PVVOcukwirJgfq2O99c9hvfE8HrKhSog2+YSsyAwDYDJTiY1MYdTxddyNIBKul/9kRjU4sPBXgoHkJVsH6bh3coPcF4D5kRHy1NfA7Hfq5+TMhJG3ebJOKFw1VhaLWF3lZkZ2930mhdysvpwPXtVIIYN5v1Cg5a++6b8W+Z3VPyb4T/UhWrlYZVGFmhRHfPS4Hv5gcHOOrdVgmGfI8/HpLeDOsI9kRCTucK6iYehVm4uorZDZxa4q9GkJbO+dyrlQEwl08zSFW75wp2OAHIGYbAhLT2037hBbvwtXnFzXsyVgvChJqxa6ANEdn1YBJQKxYzytZHM710cJuM/q639qwcyax/IUmkdC5XcOa7H/jyNQ1ttJqULPogigZhQfd2tXkEe5sJZZhpwv5p52a3nFrTVh5zRQXIpDttUn0KdwlIWmBA8NcmSdNPIxptoD/nbpSDSuHKRHW1KAhD2QrFf9GNnMTLWFA4R94tvP+eWc+PqkBuq2/TMSvQe6t4hg/r0bNN257ivujWhcw3BZGEzSR+aPrEtvxu84FfKgbnPqoicVzalagqtRn4sm/SOKk8+/ImphMoXyTp+r5gCSJZaXF2aITwmhvkHIkxGuYrOqIIB0h3ZCjeDCVNVqQaLFOLJErV3aWOshscLQHTNxAScvYGcscKR3rCP5gtvJi9oY53CdEcJH+JZ4e+iAb4SiNCTp/j+YjnzZS5T89pfaVWicU6/b1YDaRVQ3Z+lsLxTewNb6bJMk4Wjhn7HKE+NrARG+jqbBJFE6Qnka04wgRlLfNmnVYkPROoUzyRo+BdJzaKk6Yjl+judmogghtF3dCmc8EAq1Hch7YsieohUcajJPsL1KUv4d7UG2a1tpdGLPzRKKIGa9aznymrqzezK4u6oQsJANkWnFk1di7EQdKnL+bX6n/hDb1x5fn0UfU8w6DPBkwpudDwLKWA55L1Z3y9V8C1T3XK17xxx2rMxm3gy0gUTMfS51Wlhee9jAn+dSdsuTJTM6zIQHuPY/hiHQcDIJsyGWt4DxTPWC67XRkBBu3ibpQHYUEasyNoRzPCQc+lkLPNOozW7b/4IKDokwZOkc4E2lKN0YtFaYe5sIw7GTRiISKqb73obX2VrKbszRY3YS71/x3fS452B9ldjrFUySpD7I4myQ7+jFQ/Q5CeOZ2r0POffYvTjTt0yaIrD4Qi6G1jnk22JuemXbD+X0OBn5SE9Pzio+pluQhcpB5SE6lXqiZslkP4V/+0WIKeuY/M67tO3Xj2fBjIrAqdzUJx+PSL+le81pJ3S46LWmnruJNsqipEgfLBND7d+uc3WJId4ymuW/8226uuX/RvV8IfsZQmwwtn32iGSCZxGFTLIuVdyAB8Q/OKa6d+vk0ZbmDdVPKLhT68QSeu0goo8oA9LlflYEfxpCGL3PXqDQQdQQwgIrpYV3cYlISkroIEpEYLHjpbjYSAJH6MzS+ubjFJk7nfmx/ch1lLWQDK8rdz47rBugcw/gDztaGJdpt3BFm7mYOVpicPSXgWOGZ8KQQSLvrFOygqrCVmHxX8bjoU692kPO5K9CPXuJ5aJPgtAVKKUnGioU6D6Y785RhhGjvG6CmrkAnOyGEB/Ph9BEj9ydmT/isK/SZgL/y1jMhdeX9cIa4xHYJt7Ims0gD0f8/xMyfP4adxwajBQD1QScYZXpLV4rq0l+6SUXmRBYwAm21MBl/hgmWdlxc4BBfkX1zMo8SQSygiygbpzzslvo6W9ADoZd0Z8stgUD4d7q6Z7ITIs7WkJdYoyZVMPbonOItvuvzlhauDZuhc6eDcgqHiXyTJO7d/GmUiVpvggulWe1lzsONo4pSLL669lw1pSEyn4fh2UfS6EubocuCCSICvevMkoNMjHZFA9SSuaS4iq0kaJhuMUmlgZZxHdoHjd19pPiyMSCwfsOCVgnE2I18qyD9jiQYDtPpmuBaVl6ozMOvQ3j7t4haaQTllxamqLlGicip/b9DKx22e5rU2RXOIaJEDMnvNldDAJTJVTmEiZaEUJVMHyjkkqG2/z3M29brqw+P8q3rnCvvsMR+rFpR2xm13Z6KB1gtxF8tgTajCm5L6aJ8hM0hHH2rSp0TVmDZ2dN5iqQBdTc/oHNrLP+u33PQMjYKT/9e5FBVmFVKzDFcMLolnPkzUGhmxFvmmry8BzfFM38DrxrRaAp8tM/ZbagKrvosgfcJ4b7xKEFSfCTVraDwPuG/YBN9AkR3Vq0YvH189YCjxd37i3mEghXvDaFhZ2DzCJQlMMayCWP2V2j2Eqq0b33qP+42R9ryW+CVy1MUtJA7YoLgotXmA2syR4RtV348ZMjnHyZcRHcX4+fZuDlHAawH7qRTXgkodQdZJW9YKNvy8Qims29bWuBRopPfRAjYiohDPdCKi+jVJ8pBQ6wP4kjJWNWSCVRC8O2oZ9JB1CIgXdCC9Ex+VV+yyH3q7FeD9UK0pHLlHyRpjFfcgCdkGsbnLd83EUlfB3zbAtGEuz45hxr1vLjDcBHgGLsx8c1s1ynWun1tpNJWtYp7fFoOgLvsH9VcxOB5h4DWTwqxRvLa/uM9J2kYSMpOD++nuXV4WgNd6RH+MlhFML2cgsPS2YqqNYWgnTex4wf5opGUe+6Ao4Eu/G8r1YX3SYFnh748BhfMW42RDovbXrfBlESdTOTFqK/7EwHhtZWkefBsLvA/hyZs9kuOmmWzjNFeKKYjvEJuVR7kdRw8kMGP6jvaqwjF95TVAW2XhLfsxm63R0uoqW6k6PalL3ZleEsDwZKJNYLOT2FwiI0VdHs3lFZbawNvIdvfY3io91/GXVSGdcg3ceQ7Yx2dSe/Ar6JQMMkwf8DZkeVf5p2G8JVO3yD7LG3gzSxHHPdrCaxiuJvBj7ETtzb02SG6vGht4bBsZPiBCwtpNzxNFcIupLe3USe8AOErbivh9lNLzlq+D8MHOr4tZl4P4dJeHpihsFHNETbnHcsqlGSKO1SXXxT2hjxZ9wcd69dB6liDvYf4HccACZpiEKvY3w0BddEWv3oMjkbcWcT/mtAg4HBrlGrJ6HZom5EVuo0g1xTKBSvJTpud25ECKp5ZDgYfx/BB0SMziVpSVj0E0dW4VoHlXgXRpJwYZgiSS6RHpLEVbdJ8AD9y23r3g3FcNfxSfr/ep1HtD8qDLV8ZA3MFuEhHIkR6nkTgxP5LIwVk7Fj4uTBvE+czlfcU8VkLy4r6aZO4ctAIAYYH3hAKRCBC3Bg5RSOqGGjYaTD9kcugCwJ8BkImJ3epWDXqvw0SLt98jxCBaF9uzx37TTecNdpysAzQzVktC/R4oqBr1a/UeEbjLSWn5cBy1lT5DfUkgbiBs631JHvRE+linRmJMnN1nY3Hy5xLRmoX9KTkrTNCTeviR5wH0z5axzB7yHpiiUBUU50V8u6ofvHuO1/7/FQmjuDOlXCMx0ayPXnqdjojH6JzKsAx9GHQHlrsYZFwV9rLMG62VezvsZkFhwRpSYIpePy3lOqWDsDzQ50FIeeIJlIUMizZFrYwSsrmKpKzwNqsyOq9aWuuAeMNyxH7m3JaCpihovI2dbWgub5N3LirxKuSvW6gV/3EiTj3Oqdeg8nw4TnAqOcjSXi1PiMMqhQYn8zxnOWddPZjEbHs9cjpjBR8+EPk8xwYsL1MsaflHOw+vbHjfqFZcxAHqiR92k8TtUA9e9nX3g4EUeNosHO8DWSO0IIk3GuC6fGhT0pLzEFPQP+7h1zKmlzL2rREw9raecGwyguDP3lJN8lAwKxOz1rAyDMpE1xdWV7hk98qZ5yM90cSIEW+ZNCIP8KEXzmI4epjKoxZVV/orEOBpvQ4EIeiv/Rxm5WfDYEz3m3GDwIcfou4x5fCaO2NBsPEkIyoJ+qAScIkS6X99VoT5KAQRK/G4ZEv+7dNkeq7OS4osQAPD890R3D6kaxR9Wjx4IMwi0KdAthhjjv7ClIB8kFZff4cg7OnuB6ENw7cAf3WJGUBXTIngTQdyhwN7APEMCWVQ4MUmVt67B+mLYkrWioHBzk1cU4iFhwvqSfMOC6Q7R5bxbg5lQYN+hXLEmCfJFnRSYKO3oGi/cI0OCjTM8TnF054nOLpzxPCQukpOye/Kcc68mzcMo1qBZ3bL/sA3Zy7EH2djo9qY67WGcMxcdI0CbS6uzk1V1dnJqrq7OTR+s5ihHMZrzODU2mfs+1RZNvZLfJHQHfLOFP+oMk4m+eflp065OP2qnG6/9fQfYi6+RGwrpxht8BIG2u0rpoZ23aPKgCLqdqTYhSlTSPDWo+O1ti0jjDf2Sws0dAlCaWFMDRny/X3RE+UzBGOWLAbPy7Q+7PIGRc+i9QWQ4jE9EiKreYS4cDvq+J701qTrd+0IWzejuSIi8lq1oXucypGYtNZ+d4f61q6mOBYya0FkBrHJyTSmq15PftKAgluH2T6XyX2wnr44UVhw2ZoXoF/5AkzuvxxqeVPLTNZfI/ptZKwPMHbKZJ5bCPFU3fjkNQoEgZ0Xtut7GgK6q3aoI12jyttAlblji1qhebpLepAtvdGW5unjrD8e7Z4mPu6z6qD4zOBNCkNbWgAm5Vb3hZahWTvCRK+PjvF6i4lZ4Gkk4dWPwGo0mIz9KARl5pgAvagAZp9bgTRT3Vii5EjmjMa5qN4LDqhrRoq+Dyb+MfbJIZXSWkVISNcDJsIYZxTrjQe/6vNBrsF2XjdZiGJme6AhG8apfOiR/R69dAthOLy1/pVjgXNQLfvVLDlPaNSe4eh00CpSDwATGl2oXgM6S9gyvfHrwACMEhB7qM5J36OMp0ZJ+LyKukgK/Y+/v/XbUujZadZl6JuGxLLPmhcrMGRUxc/yH36RhPwrVG4pE3CJMe6xn2pogjzhN564GySrIZisFU/0jKhUJOVtpSOUHtb6MNzM9L8kkCHulbxsKvPGPcN1He4KC/7nqRjUwCxEqNGnSAZOGszhIWa0D5f97QadVI5SeNeXFWspudkcMbYZ99i3G93B0u02n72vpByNTfy2tV1xL9cEAFb1KGrubAZMwGBtDWjh99IZoFl3UJ/J1eINHdnYDLhBWuVWAg9V5LOPxfl9ipsX7Q27fk7yp0g2BghLG7mipxx8Mk3MLqcEe4UPD6J0nuYOFfpK6rQ0ZgKa+Ojq3hsJQ2/+PuAVje2H6TUbMvsetR0yg3HfF8E5AVATa52bVbfaWjKEqPX/maCYzBbhQX/U/En418+Dw8YEEP/WXaeZrnCHrSAOEwDfgAroPsTcb8yi+kZLxhZLqFjfOH9vEt/FDBTglc+SIssTJDzf5RGxYfAYcNUGMUdHYfuSvVzgqNWYeIH82BljID7kClqBHDE4xNBiZAbbg81CUqQ5MK4ctEHkk9Y5RiqD6XdVT1iMPKROh1sCgy+0aWoCRW8XwXVEuroQlpgeFXLvKB1a9vWtOxnS4QX7SKphdnYrz8Oddf0VcVt64+3zACknsqix5Juw8qAiJKVymCYs5CogHWIzDgpEva/suu0bwrHKeOP8tHsAm8cBCZtWNt+L4B5ny6obIm73/24BeOBwH5FASU+621B+4hV0b3IrE65FGoWR3h736/f4anm64raIVi2DJGA2Yp3QXLMLIMN1LRBSo8K12WdRNA7xGyKqmypznbZIyAHPnbJ7t6zRMZTgd7mAE55U6/bQtY9Nb0E7fvo4Yomozt3hXkVckECr1gtYY8etCsMZANEDwi/3wF9axOwyCR4tIjquOISGPZvFj7ZtQ5BmBl43fg83x2Y7gq+wth41qBmlKgfVRgeAIrcBnpFL4eKSRAn/5inq2jSZmsXaJhlPF2DXCDl2mp/nYhgjnVer7ikWHcTDzMLbPu9pmS7x6ee9HpGfRjl/odEad7Hbrge3x72+4O+Fs3QOZ0UEXxQaOnpf/EyCZ8lArx0B+HTU25GBnLLtpSMM1nOnX8NKHCVEafplK+fTYNmxhvAGPkslrnVEMp5RrEU8lfTtF2/vL7llFsPZMP6zyx4Dt5c0jFVJNR/8D2xoc95qFQLjm9dKGeNqXzotZkRv/hgRiBjkcwRfdhLgdUOAeyit8IoSMQDu4o3O3LOiDst8u2jHQYZ0ClsfrAchFAj/JKqYfDksBFItaYi2Hib3bZNxu1BjBGf+S26snX3JxgY7bucRcxItjwjKc7dyYm3JMPnaMfPLqyUEiEduWXkDxc02q90Hs4g9LlfgsQrAFc/M8QFw7SfTMqOogsmBHT0uc/o9hYnVi+x9rSjWEZdux96FWZNth6NhzCdKSGTILunf9+J1nZS/dvyHU16b+S9yBPoSoPzWKnjUtZ4/a987eskgfPLuvgINglSBRqvuimmHY0TOyiIgEWDQ2oamfkLMCcNjuwvnJfJk9OYfn85gbEOYffVFQa71FhcOaufc6BdJ56bnZl3y466jWFHLadOo5jgQqGzIRte31nPAQYn8NwGYd5Fn5D4+tMwJVh0dC/PQj1HKw+KeHODeLtspBAfXE/ZWFVEV/iMOLAKpo6y2yPil7y4sCJ5Sn1D5BrTxXhxAJ8ZvvO+PzYYwOh1aRc25GDjSU0EjHMJK4YNMH7I0Bjp6M4FoRrmLFVMc/8Pp9uXoh75dS9gx5geED+YBPF3t4H2kQvkgcd10k42rwJn4LWRZZ6D1VjR/gkvAexFfjSr97DE8mQ14JWs8inOQzs9+szYqqpvtAMR/3uTLnITaKhuU11iiGwBvOB3l938wmbTR7V6ThvlzPzDxKFp896L4M6b7QCACTPh7whrt44qkjRPtXNZLrkE0JSfPK4wz0DIQAYq5AHDbnj61yRkKQB0bAYgYCbPKUEwVO/2/Q2En+DJZLx5rRlGvqHB4qqdoYnDH8rHff7JkWc872ik3xxyjWASAVZeN17TMjDNoFY9LAQG2uW+ftPF8hbFIA6NkxVFi+IQfrIogDVPDWViW2FvhNEQO5kh4aIjtEoChpQ03Srru0Qt8Od29Kk5QbpkDbdE6FyT0TevunAEocj4Cz438u9rxWmEb81JBAii6CLPFCtnxhywkxDmKO25GWY+Qpe0/6zNiqqm+15+08XyAML12NnuEAHxztrD1MkV1dWL8a4ytdRqu+qfXOZxvFbLmQvkYVjNqN0eLKJ9d+va1YTwITVZiGvVVwbl2soI7TQfRJl9s5G9E0fIeYYZuy2IrYR6XIE/BvyswQO6WuqIuzwhDJNNgRdW6OPQgxPc31yq4tZBm2cbO/rfVoKKl+NnOS8OHbIrC2xreifw0PBwlaVoRPsZ7EfPXkzdscbY2AE7tnfrkIApKe156yNeAMFgqxQBVgFWAVYBVgFWAW94/EAZwhw1OOMprgmScX9v98w2+jmtqBsyw+D5YE7oAAAElogKigAHeyzKkQQxrOab32YM+QLhgIZb1HxSFdvboahwOzQDyVZFEU7ivCeUgyVbY2fMCSDF3a5zQKptbbFZE/VLx5jb46hLmx8/UJqWmqqMO2szpxrO1ocYhnV/HmWltq50c/k1tTRhe9OCxjMtgAVVU1iC5m5ICM+YrQgDinsdkgMIVI4WcY16Gu3iad/6AcmWRb1lrGvITx+LMflOA+Xr0bmzKBbCw1qD83iwuTuShmDB2otf5qrwbk5CcZ9MqooUDsY03NzACKya2/hFFA9UVfWoQIG5QZNMQyDeHXRDzT5whQLeo5qY5lR+azj4WGQ3txd7zokke1VpRVgqmIeE5X6P2RuRJ7aWpMa6R8hByOPZ8UkeddK76mhC2BDKXKFDaSKg9JjljZn2BljYtQk6p9a23aczdBNo8TyOjK1QWmKrq+Hb1ZfWidu+faeUqCzyKYdlceKZjVel9QEzz6hXKieONHlY95AKHvCAfK/jRiHrZ4a71anUIEHXyhfNvWKooNHCNuYz0995VsieQt8BvSUAqKepaaB5hRH381hujB3iScgVlFEHP0wwVPyFfmlK7c4X+keiV2/vycbZ9KXwu0wsna2dXVFlrBbmg3YAZVtG35U0oJGB+feklKWELW58u4qZZa0N1NWVKHYgR0v54WB9byUlco5h+An5qtPVhkhQRClkgXoQcoH5I7K7YdSjDh5DO4HutNST9opLBDQ/aFo2eaEY+VF/o1gZCgqPjvv3A0kbdXRxMOPMxK4hOFL9YfCoUPNV3e5xghWRI5p/TrBKko+I6g3pNtCAIph59YUfpYzZVwR5NMwE7k3zMYCbKDWgl9CnImrj3zkHGEwKEH8rOYNiCT7rgbA5qI0/Z6s91g4+K0V9yjg9ncm+BLualqAJM6uFQkvfJ63YNVV9DpS9XAaG4QTy4l7vM8JEZq6M0DojuwD+H7UsclJjFJzB6FLVbEFxJDr8F/Kvxm6d4fPoZRM67RxQdVu5NNRqJrnfOARwPvZPS+s0l4anpUbY3900bVCp/jbF+7RQwBaW8xYlJOuMhoa5VlABXGZAlj2Gmsah66VSnCIW1G8LkjXzDeUnuQHpBnKG4dclRlreXTwxKfMZ8qxKS/sjV9VO2HOLe3NheRF9VqpNBWT/vM2fzeGNQfOZfgzT8yUbu9lvPAktbgikCqtWhUif1or3Wumizfmn+jXwQkeheHwHd8LjGYYIJ56rEQp1S96xZgTMX1MuAXicwb1SObxv2q2PDZgxwR5HFoavp2XeVoHggMCZPWmE0JOmt/bAgw6jkj3eHlztk0cTowuXXMmkyVThtTH1T25d7QK+ZdgYH78EgL0nfI1y1j1nHMXXFtL5coedG01QMiB1alhuLgS6Trpw17EUmVl7293T3BXSgG8FHXbM6EOfaJFCDpXcBtdYPY2LhfI0osNasikkJWUdYlLFmGMiWZKYAum44G20jY3nFhtG5l4TaMEgTzOqU/m7J1ApE0hOYJuGOqqTGjAlT7cOa1GsU9wnDCe0GPn3k4f2q37UKS2PtSgRoHjUK2m7qB+F2cEEwm63chr0B1mfjgllOvI9cA7O33OXtOL3xW/mnAAVg14IZPSBktcGeXukX4kK2IHGt5oOJel3/BSbN6M2KOd+AYK+zLEyzIqf+NN5vqRcsei0L5Pw9DJPY1tRr+u4Aoh77hNMuEVcfofVxOE2ve/hDK+JcVSLaQJCmL8HcbufVNKVitQR77YKd5OCdUyJ1xeVAlUiwnQyO8iHd9uRVwRgyxarPXkoL/254ArIyHtTVbOx6it5Cn1SoHoR1797cAYgaR5aiRKOmqHGjAnMMAN0L36eiO0w1pj92ZHFPZ05xeZyq+rDI3/1ovzZy9XoCNKFOZDDCtmjM+2XPnot/CAyu9goMq2EckMqu4qsKZSe9IcQcyBL/sUT4sUgIxNcKPwCfNCY+NrfXrlT0VGHJXzhrtkC/fPGsbwBmepwDlf3PjTEC6MjV2vlyBUDV3GdlA4/10/cxaSDfDUlmNGwRsGBfHNZeEhvdqbvMigzmr7RCr2F47P9vhxTuL9jts8m0GA2A9q9hjIlqVk4/LUVX/zET9zKXR/itrBuv5sDrGaWM5jBACxN4P/4jjZMFQyykmsivvHvPTAupbVqaNa8LifKyZgsQi77mR+3xZurR8FQDa/h8ged3Z/fuW2M8+FYYKtkbNRBfdIeGefqYuxvsNNP2S+D292eFL5o2lIKtbEtMK7luMyjsjnJ2N8A7klmtcxEYaJ1koMZSbk1QflHKydSTF7JhJtTSblFo+MMdirMpI58jmXCdCuaqY4MPwVyedMiNATaeWaSJ7kk5MxiR4SD4DduI9zAjAqsjgEZVDqlPHj14o3YiIRW01WwsJRu2oRbjAep2sV1ZlokpvaKa098SZCwS4sH6+X88uKqrjO73qxFx+xBqD/iGdQP9euryOTezk3B1yMglBlhIlnglNKtiAAzhEL90zVTAmyTBWxjPcKX2utAH19YinkSx1WLqf2kpk/gZA8PuqVBNmESAt/2/z8+TYx814Z9ITCtlxHNt05cBFZAAnv4GaPOmqvQDP48cOTu7C2JN2zApao3Ww144BRyc590v4H2p5HI0hposp0D4O2LDWJZq3RNtDy/RgJ/BkeGOuyv6YA9oUhsxY9deHbNiRaC5+FGeWm2fzQiULgLjfOjFPTmfuxhYYjB5GSR13nUwusPEi+PPjAowGQvsDCnfWy9fQhQyPj8MFfTU7+Z3DqgRvm617vRlqrb9WVL08gY7fO9UwncieSW2AofU/+KkdEvTA/OVvzJJRyk6Sh40d0By+iLoJVpvF40DEBCRXLDNYndTKeRDejfJkpT3Th93dvAqpWn4xPx3ea6JQINafd0FjePU1yyWO47EWy8JCGJ1eG/OQkTAKmRpT+dqQZnKY8UmGFRyfvZQvRAqDMCBLo6H1Ffkqes6J4iHfNURzspJThepb/DKM3YFFdYVmcyQrjyJE/Pkvnja4QqSl6kL4CLinggbAV13lo1ZCxsRkAKLGQZ14lA9X4FI2ZJGihgvYEQYbankrh45eiBMv3z6clmGRKRJriZkAT/Xa/pXQJdxS72LBIqkdlR0e50kQhM2BkHiXKayDvKbVi1w2mYnMooseuc26IfH+wkFGVMoTPtfNRZug3OOEoJ7FYqtHz8rWRWW/SjTzccJkPZKlZCTQ4ERMHZNBu+u1/MUskVsPsVGWDnQ7vNgvgnx9/sguNXGZ9nWB3I6J359I3T0ruz43/Cx1Q8ydU8F772fgJ0YvXcnTO93RG3YbUVoe+g8XbHmVIbrRWbHYEJwK1iGiH6gUVkF+FBSHrC1ILH2P+XxoP8MJUq3EpBwM0BP968bN+X9zvDdbZBJdnGQ4tNO0vOvFsy0GsON4AJ29lTWx9WZMknv0m9z/oyKHjerT6mAQmuHHyyHWvavgZqUcPW0Z3M2nYJw0+23wRNuBo/mH6RzuPrDfZnEzuHQVe+gcFhbWQgxjYWdNK74abp4En1WlCM/3aD7n8LgIzbJpuJQvs3aSKIN/WZyFSXIGjicvJjDimPndjT/uWcP7zvSpb8Oku3aZaODR0oOVl7iF0Y3j5GMnTuJHuJKWW9xX+oaVoNrawrs45R8p9WvGI8boc+RxToBsOj0nbBsdKpjndT4+cKIJEqsFr2k70XNbXwbetZ8k1MFgmGdRlLAZ4OamtJnUPozRs9RzxlqKbZ7sBs+aOPMjqq5mU1ZzW2SpZtVxM7w5895X5GAWW8oCHOxAbYxvbUPBav5cR+2enBNJF97PlKI2YFy1Dxg6hhSVbgvMREgcNG3yr0ZvYSX58PQMdzhcz93N34GsEJzuJuPELnblEB643LSabp68QYdLlgPNC2u76aCfNk1+Oy5/leMIazXhmvd5RNeMGXA8YdWakJGvhhq6k9Y2UptLn8yHqIrwsik7+FrA9SIflnn2iCLuqoYkIGR7mtyPD+LPM5HwSg3FC43FCSMRtR8djHBDnVqv+IlO12RnRuHi9z69TAa3r6HbJFri3mq+nNs3p5QUHxkUqKbv0aYDzdMzKoGOUwnyP6VYUwylYQdiiLQr0Sajnq4744aM0xOtxZyFdBiw7TWacWw1IG5YIohvuziNTG+kZtbL+LfOxw+ijvUogqTWOrPDSALhx3lDcQscDbY3OvnDdlOt1/8WnZrgDK+59bgAbfrHU0N+Yec+3m2jpckUFa1BW3z7CllVdB20mglZB4crlN7qzH5wBLcU7WGbbO2hgQo/MHU7lm0nu1tmkbVJx9A788OPBKtYqylXXkrNwHftM9BGA+pGdZ0YVEsYQOLvueHZHBw1tqnLVKY9Keu+OXFf7Lb23Zy7NoGKyK1zC5gMp5l+keZvIoPFYwocTUnw5e9Ew3ddZ0Y9Xri75PC+wDTTgFL37Hsa1+clmX+s59cdWBARI5pz8KqJWdIT8GGPQ2GPyLVpTXP40lOU2AsruWzJ6AIybBSQansHvOzwQocW0QprymXMPXboUKlHz9/t34VqWzt1CRXSpAbXzcHlZN3kff2BOKFz1tUr86B+FISPlN+YIG9D3w9xIrV+D0AiFSLMo1QUk3O9HqUR9eFgIRkA7ReHT5GeksjScKgFm/ToHH5qWZDBXYnqLOpGM2Eh8Q+rjZhTIZw1ovT58Eskv5GnkC5OJ6X7pMu9edJLhD8wXHNt6MfyQ1xHglDYo3qIxhtSnI1wh5+LbvUNr8S8NJUJQiBGz7JLdbUhP5MTHU3zhh0tNgSeCF3RCpDnKh1qk0gHlIZFeTiWPagDSUNcvt4aAsGK6Kc5kcLa3iK+Yrg6p5/9TfVapvokcnfdM6tWSMrFX9h/Z62Qjh+GxfqvGgoNnSUWoCnaZuTL02rBHxlAYCpiiJJ5taHzqsH6oghpSFQDi2rUiBeXGplqVjgTVI/lSf22ht2r4LRVb6gw718yOnlmQOwrII3JKG7SRboQDV8BvD8wMQfu0eK6Hv8obKFZ7DOSq7BFPEpGZOs9zPl30JJLvjIKfrnVjItKvOoTjhVhsrADqLc1jXWzOVWsAjMtolNXILupFXvmHwsBVJMiUf3NPzp2bwaPnRoPBKJmRK7e0DElP/sOHng816eThUcz6+Uq1Hqq9JimZG0pqcWnoRD2eTdMJV8NwnLfu7cQb8oUuFlm3OXj9gV3nwyOEEmPRyt23nZP9WLIJapnnJH5LBQufiAK8v/BjUMR1+6BC2tKiuLVAEVe59TQZtSt7NPZhuYzlJMiwpL/jrMfo97ImFBF3sdszWam10Znc8KS4hQtjXAICz1NBPeKgVRWrXzBMvYtHXkWvLhvUiVYYm1Zr9oxpu19n0SNcctAUZWGhgVpnfFlo12LdcRem0iEVXgX3/qwhQrXQ25rVNF6x4953wOVIyB7QoWO3feN6cTzsesVG3QHAoHvvx1nD7rdYZjOZf2+HLB1j6aPGYhK+DQR+4OvHuCGZUflo/rNy/M80w/8fMvHfQL6q2R7MSnakE16ZHCGQOuIJQ8mounAF5FiDYUhI4PZsBODZPemCoRBCxgXh6HkqM6zd4CM4SlkEi+n70e98m07s2qJ2JhBZUvNmO94yavenenYr62eS+4mENfQEJxup2PK2w048jlrffbzKYiYr4S/7pWliFPMa7pEB9mhOn/cv5SgXRYFnu5irDl472/joGo5DyU8A6YGz8A0RJLVQGs9ubsEM3An38w51gEadb5kxrkCSPaZ2zCsXyyiT/p+5dgixj0t6v1vkNj5p7rv4kA/PmF4hDh2tiY9czN+RLZg/GxUBIyc1ezfpYCmbI0SlG9HOCBKaVs5Y/E7QyS/iYRFFH8djIfzklDYL8UZB/ktZcmD0X7tyToY4Q9ILk9d40G1lrTyCaWnTvmnJ31yp6Ul0gOFiI2R7bV0fkkRrUzUDiga7671l1FH0Q5ocHmEt7nTovP5v74yM946edhp65Eb69n1RmAfgEIh3kZvGieUlnVh5+g4nVsWW/SuIUXi/yFgdP9dxoPwUgbU46iJqF4D6yhQ2T6CSVRhYXdOupxGXyJKcNRJckjbb09g1vqns3apF5mOn3d+haOj4w3gss7tYzchAN5ND17K9Rawxp3d+QMHYg0BvdpbubLfbqD4SeVIlsgMB/6vBi4aBkswsOekUvQY8Q9wMACTZTpntSWmO39pMq188944dDdxpw28DxRCP40UunFFvLkHFWwaw73e/71+AMz0jUJCdBhq7TeH/G2UwEr5HEgTmA8Ae3KiTA8LGldVJwGQXCRYsRvus5M+aNrIhOLEv0L/7RP36ehEGwavKKRrYjFOurMLOpkdGxXKvd+q8uiMRckS1qWetR3Ng6OiSOn4d5QRtAIfq4U/kKnUWvOmfoIpRveYRSN6ATBN8Sb01n9rSS2rN5uGewj1tgayaP/VW+VOoREpci8onAqNHz07DS40s1x7XebzLk9ICPWz94jNaEJRhiR9QDm00XOpsSODG6YQ12xBDWulz78QRuI75W+KRhue+ZtQ6EfDC2OL+NHjjieJJ1kWr38a/MYBhwcj604ggZukhO3hiqeevq+Hn6jDXA0S4DrGDARWqNfj9rM9f1NoxjU9r68Dqo4UuU/N9twdqL7uFo2bDCCRZUEPDzhlXbk3j4Aq2li8K6opXMIFcxX7sqecYZ92FwSIN5LqEutgObkALi6PKJVQH6nfHPrcNsKoY3V3E5euYPUVIsBG1QeX+vnNsMquP9E7mDX0cSy9vfAQLKddpyCo55eseip/KVc5nMalUnUxfcoXRjfTO3+J+x8vWWYDXQJDqTV+qtlRaTEUxKSzyuybvmTCts5NJbBrj/smS5V5De+c2u+BPHElKuA+oJxn8V0FPMMd+gieEoOubT0l2ohf1ygMJjZtLzEHxigHnSHkutvyTMB8k7LYoqvZFNqy5MHkUsxKsCRnVrjtj2Zn0TraYsSfBw+fKrGRuRJWOTIUsOPo/5R9hVKmyi3a9PJjxltsd0wJFT9MMwHjrzwIC82ZXz4iAjvemM7+9a6+HnPphhAsDCjhvY9QZCAoFitq5oYS/4hz1QH+KtjD8ziQVGtfEF8MswbXuyoj/bgDnNGD4vUj1P/69BJtyLM6gmhNk+bIAcKidpQQNNe+QO9IhSIcdQuDgfDKYCyicotJYJTXgh59nXtpe6FWCieJgRkvyO7Wr+8c+fjMI8zDlObb2xbDPh5TGPxGCXR6DQh86VRUDMxU2LncYQPVbGVKGgAOl8IyunW8nuy2YzUOpfN3DbN5LzuhNM7BgPvuWhMWD/brSEJpiyZ7NHgcr250y/+o+BR/KE9ob1ZCWbXNnPO4y+zCl9PHkiniPw+HyllS5NndGX1q4+QBs4BCCVJTAm1/LBcZZ8WmZmSTU7C3lrSUd967U/SPMEmUcnlNY7KwFc0bZsdVI0u4p6le5Pf4OBX5hSzY4GHoXXbThOyH1XGJih0umgmqyPnNrBgA0oMN49UR3wdrrtN/+s+S1TpMPi4EFzbM3TLbueWppEM9QowQRdzU/VGpGGFW3WCw/1lkEksFycoFEsSJSa+02DWr3SnLfIVDM5/vHiuro0U3fz3Wyq0THkGyzxxtNjifoDBy9K/j7hKmhk6utFGqrX+Z9itrOSbjyypKWsUa4qLfItG2sn8ehdFGuKqnZTibR8D40ueNtN8jqpNCnBMEmnRN82oWvIMdvW5LlzW3J3+RcTUPCDz4iVhxBPB1D/SfwHDOuKZH7yDFSlQvmHDxlaoRc1RNWC2PGpojmV0JzRMOP0my3OO57+pkk3Z5vdYs/zHd/KGVZQ5B3JB6n4bdlqojbG916Ti1weDARVLHpRQIliy5oeb7VngS6rSPkDJnSgoORGNBC0+1tqepDUegDo8yKuvJ0XqbND81TJqvdUkXOhl2wGL6qqTh6TjP6F7vH9SSqA5MLBc7oMkOjel11OICCYMv4FHFf784DqQCgTeuC2tIFlMcZ8br1fp48exetAZ5cC5EVbpKZPZ332ZJhxmXbC6CTx61/LMcwylX2jdYNRWpHC28hvt0RuH6iIwr+LwCcL0JoLmmCIuQDp5zEILs9y4C30nma2BabygjL3cfxOkfntTGdbw1eJ7Bsy2i2Ef1KyNOnt+N1wsodFG2dNyjeiWmUnsu0OSKS+PZYoXg3l0tlWsd/h9s/nO2fdh4u6v9nKR+G86tP2y510QqFVQm4siFn5Qpm0K1ZMlEqkLC/l9RTPwNT3q6fMImIgH+SctFV1Bhh3sMNOVgE/75Elv9p1uoEFjQ3mWJAZxa612Bdel9WHvHyHx1rVAygvHmKlXtLYGf7Kw2RK4F869KFMT+rouGiaZEEocl0uksZKZ4UOMxeZe9sL6OBVFKw39yKxdXWjEvJoCGzmHCw1CtS1MuKnL9+T6tRB0eAlJYElLvQ5+uhZ/yEspBuKDpm7i8hujq699FN4Z2vwvMXt4CeJicZYvDEFSQml+qkyYkk1aCovupyQ4Albdo0cLCWqcxAQoe00ttsVTo2ebzBFtqp+hx78DXqULE0gZDEbW5sR4QnkDZmqu/8ggt2hhXGJ0MS77cAXvZt7ASvDtS6UZDGPN+o5WT5K6lG07wzVmC7Ja3vlCxG1ihJoZ4V6yTmR6FIzxbkzOE8P33ptBoHJ3oNsAjQdNCRye7ijONyOgQBcpRTgjlqLQUy4meBkj6gH45tMY1qp/fYayzZMPgsAa0/GHIygPiqBn1od55qWW6E+Gtm6VoQzrNnqr/ulw6/ZK7mwVZ02sfgGY4VRFz8b3YDYy8g1z/eFtYuSQN0yDI5QyWNJ9GV9+TTJwLI2OqSxB1FxmN3+J8zIgEakxRw4Qe7cKVTLNkzI4EW+damKNk88ZYNCMp13XiESdyW20vYG7dNomtoD7KLpIwhJJ7bOCPamWvABTmVm67LCvkUvy1coSX2cUP81J1JV+/i1F+n2XHB3OxDhd1OsziU9QTn5G720JWLYnnj0YsblgsnEQe31jOvZtYtF78+Av7qv9NIJ+fNM6TT+U/pLdD049iUguDMu0JORXR02MxLTtriDLIK2gWBDSk5e0/OOQo2evV63oDBAiQ68rzO8qbHaORr8/JmHAkqHgkFd4HvBnu/oP8YSgYO3FCqok7V8Sjyf3lRvQPwcKXyJvAXDRYlGgLe2gCJqAGtG/lQP46I3RmZ2HQEIiyFxEOv6qOlzWvz1pZDj7HD1jJitEhj5MqdfUYDjbYbYUl36zMefy+3dtpyhZi0yYNVqoikmOiCqPu/ue3daXgTVSaG1/hlfmQVsZpJ+sz8kCIrIGqFInkTCGZivBijfUTvjIgvtzzv1YpoMcFyhlhrK/YFybb2sVYlXXAkeem0nAMlqVBPry558V4z/HSUztL7V4KYTEn2R1MqnEfGo+QN79BtgJXwijrshw4klVLNgoBmDDa9QvJT2I7ih9X46Jz58rD+Vxnl2N3vTv2rjIZB1TQuj3XrbrtkZKfh81Jx2MgA4VWUcj4fkkhD/wiMh+7Lvq3BzrmF7DOJy467KwdIVC73vsCYpGRYdLmwTreU7z+mLXRcJk/mZjYWxnHFp6PZ40wpFAO4f9wk2JwPNL+CVpnULAgoLUQ3RN/VZmDV4qlp2b2rfqx2ZsA80wvXvfNN6QmKOvQvnnBKGi7LpjDneIH8xpgy3Cmeg3scMTSoFNmSXsHT9rbjq2yIVuZMiwiGb50i3XvvJsHpnHnxLUPlle5mVqPbJUOg/9XROSRgC1Z6LZern778Iq95gECHuPAI1N7RCmIaMhZn5Fru05ueAyd6FASPvP1hB5s+5JgYXsnfFTK9WNXmceibv43SvtTnoPE6R/7Y09Q+3bG3a4a8jVaTsbm9A6jIeuvdd91mwIj3iEj2/kHNg5u6xngTfBIQ38FR4Ag18GTVfBtwiWoI/Z+w9StSwzq5HRZOs/uTDC+tSZjTbQFJbeXSY+B7DD3z6q4u6O4qCBYEgpdwgJufzVj3a8/CylIx7vWkABjc4BMuMFIXkHqWBhnGhasEuKBLvlRw4yGJ8OMU/qZ4e+IgbuTLU7ZE2C43szWDRLUQnkXqtSVUKPee3fnlYYyQ9jjzRoPfK/+x8iKkR13HGRzMfeJCvAcu2pUoBvdffCwEcyHELvmkpmtFQXznb2mqfxZ4drV1rE4AAWSJzV6+MWnG2NVFOPmE5q965JwWIyRhYso2toQ7miMS3YIh+wYxGcgdgARQMkUO8K7nHSHRBugVpXiwXvA9jAHFUAH5Lx4Udx7nFgOX4dxoZHzznzLafonW70qQUv3LYptTXqvM4STFpXFtLhDc583rkSjCRn8+w7cAAgvV61YY49L3rPmIDGM0NqYQJ4gTFaCyxhZCIcgvCFxUQIsHVOC/42si0fk9E+asl4z82c5NVCFqxU8X5ugL1lwPlBx42mzzbEfNpW47fIuEOIwKTUK1cxCwLFo2MNhmjZM63vTRBjKQEGhFEE/CwYYE0zcTTFZjRV5FFEPxm7weqWE5FGQc5iDiYl5NWQ/dueAIXV+tC0xmsKnUpxE726IQ09nuRrAbpUypI12Un7FCsj3O0BvHwdZYYnht3S4uk176oG4yqMa43x3qLg7V+LXzvud5fnZ5P/IlyNP29bq/7UBfOvUzvR5MJVdHGBxqSexn1p/NSS9GOFpawv8Zdyb5V7j/F0IeAdvskyuXxyydAYDnEcxSWHI2cZ3gzEPmuxyXkFiqYUTaZJU7sXqWHBjwWAFgWaGxvHoZxvv1yG3Ftw0GxWP+klGhR7eoCVkD5DFOCnJDqr7V/w6SGoXdKNXEeJLz8GYRz41afTIHLb3xrzRiinpiCd5UQR+QfBoRJVy77TiPkUzKKRYAxoqJ1v/j7HPZNkTkrPIPgIz7HU2Xgnr2AMeslZASOPqRVJ/XbVUjF6VP6FclNwYthPZdWFXkJS2a+SjnT2oFMZ08xq6CokNuhP2nE7CELRAIy9jLBWYFKn9H+GXnP62OV7KFoubHTEhWeOaXB/YRPkGtC4lMKoxQLMBc57zDoZg+L84hn3s0jgyDdX4UOg+F155glLfPxZ2rRDrEp37hnqRZE/scssLlmFl2kdXP+5rtmGgqIAZ2WBgF3B8Bl3tE0skkw2ziBBKy3+ufoiQeyoqGzfHzgxcqPLqliu1V18Vf1i3bpg6NFJs5Y13vT+DkMOsFBQx1HJiMVPQF5tVMTVLT4ABRAwBPoH3/aM+EkktXNJhj/4dUq8UcnFjZP5FGe4i4bk8qmmp/Y2FCjcvTC2NlMukzU/1tI42SRPhRYIXYozp3bFXSdwDPf2Dd353/FXKupZMawkjpHMmTJr5scPMBZhZHkdFEmljnNAQZt1VIXo0nbyfHXAKFFAL0M+UDWJmWmM4TVCrDQhuSiKZTxrNygjQGM/51p2RRvrl2MKwBrrll+TkYdEdfCzLG9douB4ObeWSeoP9AKPSA9JEIrKuvsH0pcli2QGOrbrFK2vxgkaymYpBBrrY6JDmY+bElVK4jYKDy+kH8SESUDVaCtVv5qNHp7nQHhrfS+UcFR8L+mDf2nMa8AqSSGZ3h0OwPeeFvjSP27ez0duswKeLHwJ0iaQZeyqbCvNh7mgN5wH1EyHTs0CmK8BJbOk9k3SEgDggWQd/7Snet8RGgBff6maDdcLk5STgA6kkiqyZ95wgPXpENQxWBQUt1ZWNhe3UOens/ezk7zS1xWUVyvEktzm09FZ8xbAY4th52rTowmtJVPEu1eoWk+alSRNyeo+hwLVjfviSIRMNaYFT7n8dWIi0HApHjg6V6AkxfcSGaRRCHaJilrF1CVU3d2LW0mSMnF00OTO6XgtyojdxXbdSTPBKiXsCfMrj6flMJFQCHlYaqnPScGjZKieMMcLLJJYCJqWXmZfR+p8tvIwq1hV3JkO+HfTr4Dd5OjFyp0iebpPda4x94Hp4Qp2g0AlnpkeXjjOPzCGFpRUZuw56WvXVYAXrJaIEHLYaODRR5PMNQGDDKUiYW3Yv/qAh60T/G8UsBXmXSQh67ESCwKG98zFwh5016lWWbPtTCOKRUkNSIsUBNQwFBVYj3GvKLD6XVy7QB+P0KG/+qmsJ4Cfy2Oldtpkbi6o0OcQUbAVaUk0uLon84BsliKJ7oWyOo6IpJuxVCYoOTd41b8gA1rdor5UjOLCNP6cKDTLNGD5gAq+HyTgJg8g+FTDUL5OoQmPGPJJW8853gYTy++/n00G8gVdzYv5PsBus8YEBgiLq6Dzq5hb7P5QDWyQdoq3Uji18VOhNUXaf3ChFzTgJQ0Qk9whx3DBOFE/5EbeNglI00Dg6TUsoeItAo1mzD9kxWXAhPpLGUyD6s2PNf9/Dzh1Y6ub/uUJOoLrC1bXWD2OFRG1kNiMwVmFJbefbtXOjPDpVAReu5lOJQ1dpx250D4NdaucYNi4lx/RYqmy2sJyMAqpED1xJmazlHmKp+wVLC9U1AAsJPScXF2fWSdDndoryEIa3X+mFNUaLNsBbTj7dyWnTMU4vVJGfxk+EV702EL0SzVAeOC5gI7Iro6nC4c0vL2vgvWAn3IHENel5Utq52VLBru5UGUiftjmff98hoQOFogEzsq5MadI0TJx9IIBnc/PBu6vLn0+t4wGtNdYXcoU6dZL8WkDWIC2BhRVEQgeki+0Adf98G70cJkWibyDryqvU1i8foIGj2yXf89wgbE4HaNz7e2mVb8ZsyEM1JeF5wwfHlnPomxNlfPnRpcR0if6UZvkZTAOrNdChd1OwgbPO4aK/YNB7MYwUtbj4sPs1AtR+XYS0dM09WTwlXqThVi//bP48re329D+vA0tOGKBc8G7CBgjsZ04rJA0S1sMwI80i+ggxu68Y07mk1q2p070dng1f43F8a0ZhORuN+fjbLmGMD9M9+mU/4z7RM4uDviZli5y5VnV3PPDoC4dhHCDS1r8TTZVLPH14NBqpAAAAIawrn4l+DOP69JJrMaIAAABFl1W+Nx+tPlj4X1pCLlB1v+Blt+XKwuwb5/bp12QQAAK1yJCp1DnjidSTKIRyhJ5dfhfDRCEJnyxp447reX+9JKkO43zMTEIWcsnOQ+flLo2S0q9L1bPEfJLAYNmilgTgYcgXBuX/1KDRvKTk77jgS0nVMuJEyzs47SeCinoQfeoWtKxQCPUZ+o+2wiXdImH7TPgefu3aXN3wtwx8R+DbVQUqLQ76QGdDIPW1aN0wWmSAwCu8I0SSvEoD8XXPs2iMm90brQmvIHgFPSFdXO9qnWtbwT6mJUSRoZrr8pVvt3TgJQHHYVNjHUZy7tBIOfZtYX2UWmBTUx+VDnfH5DJv/qBfuJEq9wTMstUqcGs2qILU4tty9/GDhjYlD55goplxWl5gThlSKp4uT/JO/kUAzvOz7Fjk+7xwHDLGX/CUXnYxR2ocAR8XmhqGFSqPEz0sEoEmhLg96yqyYV/sEXaEsv5EmDHHTuTmejdvA3ZFDxUzFgjCsP+HDpdpiNYQYz7mF5tgKj1JhQRGl7CQZFc9qochTeSKIk9yYrlLh7d+hLUgn+R2nZWqZ0ndhvNw4+rRElXF6tgcRJSJckN2RK/7QDAFIM5ZvgIRyErBIC2YFZ1REI+1wn+0LGFBsjCDwUQHH1FaX9FdKcK291hvK5Ycnr5gGcCn3H1F1AlCstkQu/XvVDz6UkY57NFzr8Lkv6NjD7XcAzomdckfRf2RldPXj7kpzj8kEHpIz5SJd5ZVrgTSpDl77UPf6cnmwoSocNWRTJy1fBYfgv5/lMnvXabFcHdI8JApx9dR/IL0GqQFn9KvGnhlObYwwkmkjRYFZN9EPVfubGx2MOD/NsWT++9zihn9Zhe1xk2sVijxzD5b0ii/+odzZVfScI7a3IUpFzErR5+K9DjebKHyLN6kxyYz/BpOeU+JCRFXNnYTAgV5FnYN9owCZq86xQZJ1kf6Fu8McrPMolebqOVfF0yrm6Uqy+blohX7EOvGdK3VPrEmWuQ2w+InR97d2okN34KkpXHVKtzJes8enc6uHAPYT5SdMuwDjLICSpIEXoZJh/jXBA+37UutjcXeSGLaLvTehYcpbDnDFGgqwJeOl7CrY0O8IqhBq7jPnEoGUmnSdTJuQjDP6UKucsxgJt54UsSHfZlvdKD9jX+9uPfMxZN/y9Ch8EacmNsaWVXb1ez4EZ7QqNA28k0CVp+dOuV1JMFNFndZsTFc0Ji2bJf/M6aW2pxqcTe/HFwS5pplIMa448ygPU7l2P99jkcymGL5JjRNQP2tgApoSYpOXDOfHf7T5xZvqnhLqVjNIIz3JdJ0tITU9gJSYICipb6EzI8HhU5dHLYqB0SFBfWo6dl3SWgpJzdU/UpvzmMx9jp2+q8Q5vOOtiSGY2Uoc8Js0Swx5ag+wTnquLh8a5EzRbLsvZWJKe8MErb1HcFxX6oRUGmqQjvqKKxR1IsRH8HKCFyhy2P1G4QgPcLlkNb2wSMdc+zytEnweFT8wLJzbMm/4vTTk+hx6MdMd5RoClLq5k0acn9u346VXL2EkN9OkLBPP0bmiBkmU6/7D2z7Itx9va5J262Hny132gjVAC8PIIB/lJGJxJLOOY/KwpByXZJYcZg5uTWxZ2yf1au77Qe/fvk8m+JNQQZ2fYggJ7/e4hmXZJ4nZTWPOeW/Z+Lv88C8j0IVO9nTjzYAXicAUtWsxrUIMeRGeOcCCKQIMFDDfTZMF4MdRJPRitl7k2WsUj4qnVGlRVUkoiWgxu19Wpm2AUxH/DWLt5TaPFW1lUu6jOZMWjzaF3V/y5fBqP7Ih3Jd+KGoMWA/Nt2YvGum0ZKojtftCoH1zoaN6WlcBu8mNg6PzluCUrWkSfIWW6dHH3uU5KmFk8xHv5zK+3wQxvKIIA1tA8TepxVMv+AV99nIiFFu6nar5sPCn5I6FSORZRsVEKng3HjJJVcY4L7CSvgcLmrRevvhq6ld/d80dfHBkRhRxfY1QbCvWedhxwl+wFC8Q2k0ZDS9AJzkEA9EaWSIUsq82jwYQYrRxYevjr85PyJZ1GQ6OcT8HtG/01vejBp8PsPP4wa+2rl27Zzyp5yIyH9Jxmzb2u519o1yweiiG4ucG0oZ5bl5vPC4QdJRuHXqwNI6NDRbubjoEN2DNQk8neHt23QSREnwVq5winmunGn/ECinM+LpyDuek1DaDDYotOg/HKPaJ9ggLwMFF1umD06ZQKsyflopNarPXRsJPX1y/xuoODY1Znq53s0CCTtyEjg33ncUbUVLgbrk6XZAwxbP9HsA28b8zOaLqk7Darx7DSBDWdDl22fzDLU2xdtxXpjOq+MUWfXMxSR0pCrj5hd73IMuGwyhX0DtpANmko7itXapzC3cM0Vyb9nDn+cxWky+pWbRe1PiY/7etUTlHuMIA6+CZXbk9QFJ5eBfykEvlcaHyoPydo0ne2CoMniO0TzL7m02RXC+0ycvmbrU+He4BnTB73WyHxt0ygtd3tI7VpPeoOr9pVFvpjt+F7kh4QSIP4UPBpznRYN6X+FkBJ8VJ8fngj9CSPDW5xVuKD7jKSkk29G/aFOD4BecgLe3CK7NHcFePPBK56gtFkizYV5ItAfDnTUJSCmy8GZt6PtZ2WUvfogdtk6yTjWjJGnKU97BzmLzVcA+tDoKe4w1R7K9j/Tq5ZoxaOzDBc3vlWymRzAj0kyaPvQK0QXKdZug1uQT8WYlGGnlL2+jHhvoBsOU0bNSaS56yiDJ8STaUr+XakayjLo024tQPHFFYFTgUURSRQxcbAXGTFWmJv22AjcbNeZfW9lTmYlFte1jPQDjRPUd6LRVO4GYMhH4mGePfNgyQK/TYhAilYRLiQOP/PrqVCQXo7F2FgXdHolxwYYiHRBAhHx+foJDDTjMpazYMn2zMiE0mrW/t209UM1k0IhpxttQ7n0Q493ww7pyCruA5mXGoD7Cp3Tmu1cQYZg6qAU69fM51V1DPrfndCL+JUFvRLaOLW6qmvQwg0VczUbcJ8mPkHA+qvT5NY4e8tR4IGVI81T9vtLybBLYyU9zKKUl8xIez2gXbNfnioxWF3UkJy6HyH42hgr3SFSdKM9yoxooZT81pbynFmGPMEc7dlo17QZZ1/SgJE6u0peSc010PsYl7UiEguCs+JYA9+0D2Xs3kTWoDXczoPBL2zy1fIdTTB9QlHK+9xi79NACtWX4ZBh8LA/OuhesnFMZyvd8q5YC7FPaJPfFqFhoYxlTx7vk9Y7blBUFh5mTE4lfZYrxlk0uOcCqXWwy0PaHmuLZy2W/dExRFHHocgsgNlDX7w/YMTACa71V6D03m8hSpZNmyM9mkha3hWy1zPXNmx6W+gi2trS1kIPfk09i2HxLqL+3iCZOVOkrW4kAXeM1bdjwKlJ48ZasP1CIFZjR4A8mWaqEZqXVzY1ohrvVHByrdIGCQ1fa+6q/lk11UbLginxoeMr3HqodZh0M2z/kUHxW8NQfS7OpqkvIkwXAFIkAOv7LKDQ9TJT806AIIyc+2tF/ohFFTjggACRoXrPykgBH98rM3sMf3A8G5X0Ewg3kAAAAA";
})), Kb, qb = G((() => {
	Kb = "data:image/webp;base64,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";
})), Jb, Yb = G((() => {
	Jb = "data:image/webp;base64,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";
})), Xb, Zb = G((() => {
	Xb = "data:image/webp;base64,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";
}));
// src/gateway/connect/assistantGuides.tsx
function Qb(e, t, n, r, i, a) {
	let o = (e) => /* @__PURE__ */ R(I, { children: [
		"Sign in to Fide, choose ",
		/* @__PURE__ */ L($, { children: r }),
		" and approve access. Ask ",
		e,
		" to list the tools it can use."
	] });
	return [
		{
			name: "T3 Code",
			method: "Project access",
			logo: ue,
			steps: [/* @__PURE__ */ R(I, { children: [
				"In ",
				/* @__PURE__ */ L($, { children: "Projects" }),
				", choose which projects can use this server.",
				/* @__PURE__ */ L("div", {
					className: "mt-2",
					children: /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						onClick: i,
						children: "Choose projects"
					})
				})
			] }), /* @__PURE__ */ R(I, { children: [
				"Select ",
				/* @__PURE__ */ L($, { children: "Save changes" }),
				" to apply your selection."
			] })]
		},
		{
			name: "Claude",
			logo: zb,
			method: "Custom connector",
			link: {
				href: "https://claude.ai/customize/connectors",
				label: "Open Claude connectors"
			},
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Open ",
					/* @__PURE__ */ L($b, { items: ["Customize", "Connectors"] }),
					", then",
					" ",
					/* @__PURE__ */ L($b, { items: ["Add connector", "Add custom connector"] }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Name it ",
					/* @__PURE__ */ L($, { children: t8 }),
					", paste your MCP URL and click ",
					/* @__PURE__ */ L($, { children: "Continue" }),
					".",
					a(e, "Copy MCP URL")
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Keep ",
					/* @__PURE__ */ L($, { children: "Sign in now" }),
					" and ",
					/* @__PURE__ */ L($, { children: "Register automatically" }),
					" selected, then click",
					" ",
					/* @__PURE__ */ L($, { children: "Add" }),
					"."
				] }),
				o("Claude")
			],
			screenshot: {
				src: Hb,
				width: 538,
				height: 451,
				alt: "Claude's Add custom connector dialog with Executor entered",
				caption: "Claude’s Add custom connector dialog"
			},
			note: /* @__PURE__ */ R(I, { children: [
				"On Team or Enterprise, an Owner first adds ",
				t8,
				" under",
				" ",
				/* @__PURE__ */ L($b, { items: ["Organization settings", "Connectors"] }),
				" (Add › Custom › Web). Members then click ",
				/* @__PURE__ */ L($, { children: "Connect" }),
				" next to ",
				t8,
				"."
			] })
		},
		{
			name: "ChatGPT",
			logo: Pb,
			method: "Custom MCP plugin",
			link: {
				href: "https://chatgpt.com/plugins",
				label: "Open ChatGPT plugins"
			},
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Open ",
					/* @__PURE__ */ L($, { children: "Plugins" }),
					", click ",
					/* @__PURE__ */ L($, { children: "Add" }),
					", then ",
					/* @__PURE__ */ L($, { children: "Add custom MCP server" }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Name it ",
					/* @__PURE__ */ L($, { children: t8 }),
					", paste your MCP URL and choose ",
					/* @__PURE__ */ L($, { children: "OAuth" }),
					".",
					a(e, "Copy MCP URL")
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Review the warning, click ",
					/* @__PURE__ */ L($, { children: "Create as a plugin" }),
					", then ",
					/* @__PURE__ */ L($, { children: "Connect" }),
					"."
				] }),
				o("ChatGPT")
			],
			screenshot: {
				src: Wb,
				width: 600,
				height: 760,
				alt: "ChatGPT's Add custom MCP server dialog with Executor, the MCP URL and OAuth",
				caption: "ChatGPT’s Add custom MCP server dialog"
			},
			note: /* @__PURE__ */ L(I, { children: "Your workspace admin may need to allow custom MCP servers." })
		},
		{
			name: "OpenCode",
			logo: Lb,
			method: "Terminal",
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Add ",
					t8,
					" from your terminal.",
					a(n.openCodeAdd, "Copy assistant setup")
				] }),
				/* @__PURE__ */ R(I, { children: ["Open the sign-in page.", a(n.openCodeAuth, "Copy sign-in command")] }),
				o("OpenCode")
			],
			note: /* @__PURE__ */ R(I, { children: [
				"On OpenCode 2, add ",
				/* @__PURE__ */ L(e8, { children: "--global" }),
				" to use ",
				t8,
				" in every project."
			] })
		},
		{
			name: "Claude Code",
			logo: zb,
			method: "Terminal",
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Add ",
					t8,
					" from your terminal.",
					a(n.claudeAdd, "Copy assistant setup")
				] }),
				/* @__PURE__ */ R(I, { children: [
					"In Claude Code, run ",
					/* @__PURE__ */ L(e8, { children: "/mcp" }),
					", choose ",
					/* @__PURE__ */ L($, { children: t }),
					" and select",
					" ",
					/* @__PURE__ */ L($, { children: "Authenticate" }),
					"."
				] }),
				o("Claude Code")
			]
		},
		{
			name: "Codex",
			logo: Fb,
			method: "Terminal",
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Add ",
					t8,
					" from your terminal.",
					a(n.codexAdd, "Copy assistant setup")
				] }),
				/* @__PURE__ */ R(I, { children: ["Open the sign-in page.", a(n.codexAuth, "Copy sign-in command")] }),
				o("Codex")
			]
		},
		{
			name: "Devin",
			logo: Rb,
			method: "Custom MCP",
			link: {
				href: "https://app.devin.ai/customize?tab=mcps",
				label: "Open Devin MCPs"
			},
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Open ",
					/* @__PURE__ */ L($b, { items: ["Customize", "MCPs"] }),
					", select ",
					/* @__PURE__ */ L($, { children: "Personal" }),
					", then",
					" ",
					/* @__PURE__ */ L($b, { items: ["Add MCP", "New MCP"] }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Name it ",
					/* @__PURE__ */ L($, { children: t8 }),
					". Set Transport type to ",
					/* @__PURE__ */ L($, { children: "HTTP" }),
					" and Authentication to",
					" ",
					/* @__PURE__ */ L($, { children: "OAuth" }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Paste your MCP URL into ",
					/* @__PURE__ */ L($, { children: "Server URL" }),
					" and click ",
					/* @__PURE__ */ L($, { children: "Add" }),
					".",
					a(e, "Copy MCP URL")
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Click ",
					/* @__PURE__ */ L($, { children: "Connect" }),
					" next to ",
					t8,
					". ",
					o("Devin")
				] })
			],
			screenshot: {
				src: Kb,
				width: 799,
				height: 810,
				alt: "Devin's New MCP form with Executor, HTTP transport and OAuth authentication",
				caption: "Devin’s New MCP form"
			},
			note: "In an organization, Personal access lets each member sign in with their own account."
		},
		{
			name: "Grok Bot",
			logo: Ib,
			method: "Chat message",
			steps: [/* @__PURE__ */ R(I, { children: ["Send Grok Bot this message.", a(n.prompt, "Copy prompt")] }), /* @__PURE__ */ R(I, { children: [
				"Open the sign-in link Grok Bot shows. Sign in to Fide, choose ",
				/* @__PURE__ */ L($, { children: r }),
				" and approve access."
			] })]
		},
		{
			name: "Grok",
			logo: Ib,
			method: "Custom connector",
			link: {
				href: "https://grok.com/",
				label: "Open Grok"
			},
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"Open ",
					/* @__PURE__ */ L($b, { items: ["Plugins", "Connectors"] }),
					", click ",
					/* @__PURE__ */ L($, { children: "New Connector" }),
					" and choose",
					" ",
					/* @__PURE__ */ L($, { children: "Custom" }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Name it ",
					/* @__PURE__ */ L($, { children: t8 }),
					", paste your MCP URL into ",
					/* @__PURE__ */ L($, { children: "Server URL" }),
					" and click",
					" ",
					/* @__PURE__ */ L($, { children: "Add Connector" }),
					".",
					a(e, "Copy MCP URL")
				] }),
				/* @__PURE__ */ R(I, { children: ["Follow the connector’s sign-in link. ", o("Grok")] })
			],
			screenshot: {
				src: Jb,
				width: 520,
				height: 304,
				alt: "Grok's Custom Connector form with Executor and the MCP URL",
				caption: "Grok’s Custom Connector form"
			}
		},
		{
			name: "Muse",
			logo: Bb,
			method: "Chat message",
			link: {
				href: "https://muse.ai/",
				label: "Open Muse"
			},
			steps: [/* @__PURE__ */ R(I, { children: ["Send Muse this message.", a(n.prompt, "Copy prompt")] }), /* @__PURE__ */ R(I, { children: [
				"Open the sign-in link or button Muse shows. Sign in to Fide, choose ",
				/* @__PURE__ */ L($, { children: r }),
				" ",
				"and approve access."
			] })],
			screenshot: {
				src: Xb,
				width: 780,
				height: 90,
				alt: "A setup message typed into Muse's chat box",
				caption: "Where the message goes in Muse"
			}
		},
		{
			name: "Other",
			logo: ao,
			method: "Any remote MCP client",
			steps: [
				/* @__PURE__ */ R(I, { children: [
					"In your assistant’s settings, add a custom connector or remote MCP server named",
					" ",
					/* @__PURE__ */ L($, { children: t8 }),
					"."
				] }),
				/* @__PURE__ */ R(I, { children: [
					"Choose ",
					/* @__PURE__ */ L($, { children: "Streamable HTTP" }),
					" with ",
					/* @__PURE__ */ L($, { children: "OAuth" }),
					" and paste your MCP URL.",
					a(e, "Copy MCP URL")
				] }),
				/* @__PURE__ */ R(I, { children: ["Start its Connect or sign-in action. ", o("your assistant")] })
			],
			note: "Your assistant needs to support remote MCP servers with OAuth sign-in."
		}
	];
}
var $, $b, e8, t8, n8 = G((() => {
	J(), Vb(), Ub(), Gb(), qb(), Yb(), Zb(), $ = ({ children: e }) => /* @__PURE__ */ L("span", {
		className: "font-medium text-foreground",
		children: e
	}), $b = ({ items: e }) => /* @__PURE__ */ L("span", {
		className: "font-medium text-foreground",
		children: e.map((e, t) => /* @__PURE__ */ R("span", { children: [t > 0 && /* @__PURE__ */ L("span", {
			className: "px-1 text-muted-foreground/70",
			children: "›"
		}), e] }, e))
	}), e8 = ({ children: e }) => /* @__PURE__ */ L("code", {
		className: "rounded border bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground",
		children: e
	}), t8 = "Fide";
}));
// src/gateway/connect/setupCommands.ts
function r8(e, t) {
	let n = "'" + e.replaceAll("'", "'\"'\"'") + "'";
	return {
		openCodeAdd: `opencode mcp add ${t} --url ${n}`,
		openCodeAuth: `opencode mcp auth ${t}`,
		claudeAdd: `claude mcp add --transport http ${t} ${n}`,
		codexAdd: `codex mcp add ${t} --url ${n}`,
		codexAuth: `codex mcp login ${t}`,
		install: `npx add-mcp ${n} --name ${t} -g`,
		prompt: `Add Fide as a remote MCP server named ${t} at ${e} using Streamable HTTP and OAuth. Start sign-in and show me the approval link. After I approve, list the available tools to confirm the connection. If you cannot add the server, show me where to configure it.`
	};
}
var i8 = /* @__PURE__ */ ei({ default: () => s8 });
async function a8(e) {
	try {
		await k().shell.openExternal(e);
	} catch {
		U.add({
			type: "error",
			title: "Could not open the setup page"
		});
	}
}
async function o8(e) {
	try {
		await navigator.clipboard.writeText(e), U.add({
			type: "success",
			title: "Copied to clipboard"
		});
	} catch {
		U.add({
			type: "error",
			title: "Could not copy to clipboard",
			description: "Select the text and copy it manually."
		});
	}
}
function s8({ endpoint: e, serverName: n, workspace: r, full: i, onProjects: a }) {
	let [o, s] = _("Assistant"), [c, l] = _(0), [u, d] = _(null), [f, p] = _(!1), m = r8(e, n), h = (e, t) => /* @__PURE__ */ R("div", {
		className: "mt-2 flex min-w-0 items-center gap-2 rounded-lg border bg-muted/25 p-2",
		children: [/* @__PURE__ */ L("code", {
			className: "min-w-0 flex-1 select-text text-xs text-foreground [overflow-wrap:anywhere]",
			children: e
		}), /* @__PURE__ */ R(P, {
			size: "sm",
			variant: "ghost",
			"aria-label": t,
			onClick: () => i ? d(e) : void o8(e),
			children: [/* @__PURE__ */ L(da, { "aria-hidden": !0 }), " Copy"]
		})]
	}), g = Qb(e, n, m, r, a, h), v = g[c], { link: y, screenshot: b } = v;
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ L("div", {
			className: "flex flex-wrap gap-x-5 border-b",
			role: "group",
			"aria-label": "Setup method",
			children: l8.map((e) => /* @__PURE__ */ L("button", {
				type: "button",
				className: "border-b-2 border-transparent py-2 text-sm text-muted-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground",
				"aria-pressed": o === e,
				onClick: () => s(e),
				children: e
			}, e))
		}),
		o === "Assistant" && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
			className: "grid grid-cols-[repeat(auto-fit,minmax(5rem,1fr))] gap-1",
			role: "group",
			"aria-label": "Choose an assistant",
			children: g.map(({ name: e, logo: t }, n) => /* @__PURE__ */ R("button", {
				type: "button",
				"aria-pressed": c === n,
				onClick: () => l(n),
				className: "flex flex-col items-center gap-2 rounded-lg border border-transparent px-1 py-3 text-xs text-muted-foreground hover:bg-accent/50 aria-pressed:border-border aria-pressed:bg-muted/40 aria-pressed:text-foreground",
				children: [/* @__PURE__ */ L(t, {
					className: "size-5 text-foreground",
					"aria-hidden": !0
				}), e]
			}, e))
		}), /* @__PURE__ */ R("div", {
			className: "divide-y rounded-xl border text-sm",
			children: [
				/* @__PURE__ */ R("div", {
					className: "flex flex-wrap items-center gap-3 p-4",
					children: [
						/* @__PURE__ */ L(v.logo, {
							className: "size-5",
							"aria-hidden": !0
						}),
						/* @__PURE__ */ R("div", {
							className: "me-auto",
							children: [/* @__PURE__ */ L("h3", {
								className: "font-medium",
								children: v.name === "T3 Code" ? "Use in T3 Code" : v.name === "Other" ? "Connect another assistant" : `Add Fide to ${v.name}`
							}), /* @__PURE__ */ L("p", {
								className: "text-xs text-muted-foreground",
								children: v.method
							})]
						}),
						y && /* @__PURE__ */ R(P, {
							size: "sm",
							variant: "outline",
							onClick: () => void a8(y.href),
							children: [y.label, /* @__PURE__ */ L(_i, { "aria-hidden": !0 })]
						})
					]
				}),
				/* @__PURE__ */ R("div", {
					className: "space-y-4 p-4",
					children: [/* @__PURE__ */ L("ol", {
						className: "space-y-3",
						children: t.map(v.steps, (e, t) => /* @__PURE__ */ R("li", {
							className: "flex items-start gap-3 text-muted-foreground",
							children: [/* @__PURE__ */ L("span", {
								className: "grid size-5 shrink-0 place-items-center rounded-full border text-xs",
								children: t + 1
							}), /* @__PURE__ */ L("div", {
								className: "min-w-0 flex-1 leading-relaxed",
								children: e
							})]
						}))
					}), b && /* @__PURE__ */ R(I, { children: [
						/* @__PURE__ */ L("button", {
							type: "button",
							className: "block w-full cursor-zoom-in rounded-lg border bg-muted/30",
							onClick: () => p(!0),
							"aria-label": `Enlarge ${b.caption}`,
							children: /* @__PURE__ */ L("img", {
								className: "mx-auto max-h-52 w-auto max-w-full object-contain",
								src: b.src,
								alt: b.alt,
								width: b.width,
								height: b.height
							})
						}),
						/* @__PURE__ */ R("p", {
							className: "text-xs text-muted-foreground",
							children: [b.caption, ". Use the Fide details above."]
						}),
						/* @__PURE__ */ L(ve, {
							open: f,
							onOpenChange: p,
							children: /* @__PURE__ */ R(we, {
								className: "max-w-3xl",
								children: [/* @__PURE__ */ L(Te, { children: b.caption }), /* @__PURE__ */ L("img", {
									src: b.src,
									alt: b.alt,
									className: "mx-auto max-h-[75vh] max-w-full object-contain"
								})]
							})
						})
					] })]
				}),
				v.note && /* @__PURE__ */ L("div", {
					className: "p-4 text-xs leading-relaxed text-muted-foreground",
					children: v.note
				})
			]
		})] }),
		o === "Prompt" && /* @__PURE__ */ R("div", {
			className: "text-sm",
			children: ["Send this prompt to your assistant.", h(m.prompt, "Copy prompt")]
		}),
		o === "MCP URL" && /* @__PURE__ */ R("div", {
			className: "text-sm",
			children: [
				"Add a Streamable HTTP server with OAuth, then sign in to ",
				r,
				".",
				h(e, "Copy MCP URL")
			]
		}),
		o === "Command" && /* @__PURE__ */ R("div", {
			className: "text-sm",
			children: ["Run this in your terminal to install the server globally for the assistants you choose.", h(m.install, "Copy command")]
		}),
		/* @__PURE__ */ L(c8, {
			open: u !== null,
			workspaceName: r,
			onCancel: () => d(null),
			onConfirm: () => {
				u && o8(u), d(null);
			}
		})
	] });
}
function c8({ open: e, workspaceName: t, onCancel: n, onConfirm: r }) {
	return /* @__PURE__ */ L(Rn, {
		open: e,
		onOpenChange: (e) => {
			e || n();
		},
		children: /* @__PURE__ */ R(Un, { children: [/* @__PURE__ */ R(Hn, { children: [/* @__PURE__ */ L(Wn, { children: "Copy setup for Full access?" }), /* @__PURE__ */ R(Bn, { children: [
			"Full access includes every app you can use in ",
			t,
			", including apps shared with you later. Choose this workspace when signing in."
		] })] }), /* @__PURE__ */ R(Vn, { children: [/* @__PURE__ */ L(zn, {
			render: /* @__PURE__ */ L(P, { variant: "outline" }),
			children: "Cancel"
		}), /* @__PURE__ */ L(P, {
			onClick: r,
			children: "Copy"
		})] })] })
	});
}
var l8, u8 = G((() => {
	J(), n8(), l8 = [
		"Assistant",
		"Prompt",
		"MCP URL",
		"Command"
	];
}));
// src/gateway/GatewayConnectionsTab.tsx
function d8(e) {
	return e.kind === "api_error" && e.description ? e.title ? `${e.title}: ${e.description}` : e.description : e.message;
}
function f8({ tool: e }) {
	return /* @__PURE__ */ R("div", {
		className: "min-w-0 flex-1",
		children: [/* @__PURE__ */ R("div", {
			className: "flex flex-wrap items-center gap-1.5",
			children: [
				/* @__PURE__ */ L("span", {
					className: "text-sm font-medium wrap-anywhere text-foreground",
					children: e.title || e.name
				}),
				e.title && e.title !== e.name ? /* @__PURE__ */ L("span", {
					className: "font-mono text-2xs wrap-anywhere text-muted-foreground",
					children: e.name
				}) : null,
				/* @__PURE__ */ L(Ke, {
					variant: "outline",
					size: "sm",
					children: e.readOnly === !0 ? "Read" : "Write"
				})
			]
		}), e.description ? /* @__PURE__ */ L("p", {
			className: "mt-1 text-xs wrap-anywhere text-muted-foreground",
			children: e.description
		}) : null]
	});
}
function p8({ name: e, account: t }) {
	return /* @__PURE__ */ R("span", {
		className: "min-w-0 text-start",
		children: [/* @__PURE__ */ L("span", {
			className: "block truncate text-sm font-medium",
			children: e
		}), /* @__PURE__ */ L("span", {
			className: "block wrap-anywhere text-xs font-normal text-muted-foreground",
			children: t
		})]
	});
}
function m8({ app: e, account: t, icon: n, checkbox: r, children: i, scope: a, state: o, load: s, retry: c, onChange: l }) {
	let [u, d] = _(!1), [f, p] = Mv(`toolSearch:${e.id}`, ""), m = o?.status === "loaded" ? o.items : [], h = gb(m, a), [g, v] = Mv(`toolFilter:${e.id}`, "All"), { tools: y, counts: b } = _b(u ? m : [], h, g, f), x = () => {
		d(!0), s();
	}, S = () => u ? d(!1) : x();
	return /* @__PURE__ */ R("section", {
		className: "@container/tool-app rounded-lg border",
		children: [
			/* @__PURE__ */ R("div", {
				className: "grid @max-[24rem]/tool-app:grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 px-3 @max-[24rem]/tool-app:pb-3 @min-[24rem]/tool-app:grid-cols-[minmax(0,1fr)_10rem_auto] @min-[24rem]/tool-app:pb-0",
				children: [
					/* @__PURE__ */ R("div", {
						className: "@max-[24rem]/tool-app:col-span-full flex min-w-0 items-center gap-2.5",
						children: [r, /* @__PURE__ */ R("button", {
							type: "button",
							"aria-expanded": u,
							onClick: S,
							className: "flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg py-3 text-start",
							children: [
								n,
								/* @__PURE__ */ L(p8, {
									name: e.name,
									account: t
								}),
								o?.status === "loaded" && /* @__PURE__ */ L("span", {
									className: "shrink-0 text-xs text-muted-foreground",
									children: m.length
								})
							]
						})]
					}),
					l ? /* @__PURE__ */ R(ln, {
						value: a.kind,
						onValueChange: (e) => {
							e !== a.kind && (e === "selected" ? (x(), l({
								kind: "selected",
								names: []
							})) : (e === "all" || e === "readOnly") && l({ kind: e }));
						},
						children: [/* @__PURE__ */ L(mn, {
							size: "sm",
							className: "min-w-0",
							"aria-label": `Tool permissions for ${e.name}`,
							children: /* @__PURE__ */ L(hn, { children: a.kind === "selected" ? "Selected tools" : yb(a) })
						}), /* @__PURE__ */ R(pn, { children: [
							/* @__PURE__ */ L(fn, {
								value: "all",
								children: "All tools"
							}),
							/* @__PURE__ */ L(fn, {
								value: "readOnly",
								children: "Read-only tools"
							}),
							/* @__PURE__ */ L(fn, {
								value: "selected",
								children: "Selected tools"
							})
						] })]
					}) : /* @__PURE__ */ L("span", {
						className: "text-xs text-muted-foreground @min-[24rem]/tool-app:text-end",
						children: "All tools"
					}),
					/* @__PURE__ */ L(P, {
						type: "button",
						size: "icon-sm",
						variant: "ghost",
						"aria-label": `Tools for ${e.name}`,
						"aria-expanded": u,
						onClick: S,
						children: /* @__PURE__ */ L(qi, {
							"aria-hidden": !0,
							className: u ? "rotate-90" : void 0
						})
					})
				]
			}),
			i,
			a.kind === "selected" && a.names.length > 0 && /* @__PURE__ */ R("p", {
				className: "pb-2 ps-10 text-xs text-muted-foreground",
				children: [a.names.length, " selected · New tools stay off"]
			}),
			u && /* @__PURE__ */ L("div", {
				className: "space-y-2 border-t p-3",
				children: !o || o.status === "loading" ? /* @__PURE__ */ L(Y0, { label: "Loading app tools" }) : o.status === "error" ? /* @__PURE__ */ R("div", {
					role: "alert",
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ L("span", {
						className: "text-destructive",
						children: o.message
					}), /* @__PURE__ */ L(P, {
						type: "button",
						size: "sm",
						variant: "outline",
						onClick: c,
						children: "Retry"
					})]
				}) : m.length === 0 ? /* @__PURE__ */ L("p", { children: "No tools available." }) : /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ L("div", {
						className: "min-w-0 flex-[1_1_10rem]",
						children: /* @__PURE__ */ L(B, {
							size: "sm",
							"aria-label": `Search ${e.name} tools`,
							placeholder: `Search ${m.length} tools…`,
							value: f,
							onChange: (e) => p(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && e.preventDefault();
							}
						})
					}), /* @__PURE__ */ L("div", {
						role: "group",
						"aria-label": `Filter ${e.name} tools`,
						className: "flex flex-wrap gap-0.5 rounded-lg border p-0.5",
						children: Mb.map((e) => /* @__PURE__ */ R("button", {
							type: "button",
							"aria-pressed": g === e,
							className: "cursor-pointer rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted/50 aria-pressed:bg-muted aria-pressed:text-foreground",
							onClick: () => v(e),
							children: [
								e,
								" ",
								b[e]
							]
						}, e))
					})]
				}), y.length ? /* @__PURE__ */ L("ul", {
					className: "max-h-80 divide-y overflow-y-auto",
					children: y.map((t) => /* @__PURE__ */ R("li", {
						className: "flex items-start gap-4 py-3",
						children: [l && /* @__PURE__ */ L(En, {
							className: "mt-0.5",
							"aria-label": `${e.name} · ${t.name}`,
							checked: h.has(t.name),
							onCheckedChange: (e) => l(vb(h, t.name, e))
						}), /* @__PURE__ */ L(f8, { tool: t })]
					}, t.name))
				}) : /* @__PURE__ */ L("p", {
					className: "text-muted-foreground",
					children: "No matching tools."
				})] })
			})
		]
	});
}
function h8({ appEntry: e, draft: t, options: n, issue: r, onChange: i }) {
	let a = new Set(t.runsAs.map(bb)), o = (e, n) => {
		let r = bb(e);
		if (n) {
			if (a.has(r)) return;
			i({
				...t,
				runsAs: [...t.runsAs, e]
			});
		} else i({
			...t,
			runsAs: t.runsAs.filter((e) => bb(e) !== r)
		});
	}, s = n.personalAccounts.length + Number(n.allowAppTarget), c = s > 1 || s === 1 && t.runsAs.length === 0;
	return !r && !c ? null : /* @__PURE__ */ R("div", {
		className: "space-y-1 px-3 pb-2.5 ps-10",
		children: [c && /* @__PURE__ */ R("div", {
			className: "space-y-1.5",
			children: [n.allowAppTarget ? /* @__PURE__ */ R("label", {
				htmlFor: `gateway-run-${e.app.id}-app`,
				className: "flex cursor-pointer items-center gap-2 text-xs text-foreground",
				children: [/* @__PURE__ */ L(En, {
					id: `gateway-run-${e.app.id}-app`,
					checked: a.has("app"),
					onCheckedChange: (e) => o({ kind: "app" }, e === !0)
				}), /* @__PURE__ */ R("span", { children: [n.appTargetLabel, n.personalAccounts.length > 0 ? /* @__PURE__ */ R(I, { children: [" ", /* @__PURE__ */ L("span", {
					className: "text-muted-foreground",
					children: "(shared)"
				})] }) : null] })]
			}) : null, n.personalAccounts.map((t) => {
				let n = {
					kind: "account",
					id: t.id
				}, r = `gateway-run-${e.app.id}-${t.id}`;
				return /* @__PURE__ */ R("label", {
					htmlFor: r,
					className: "flex cursor-pointer items-center gap-2 text-xs text-foreground",
					children: [/* @__PURE__ */ L(En, {
						id: r,
						checked: a.has(bb(n)),
						onCheckedChange: (e) => o(n, e === !0)
					}), /* @__PURE__ */ R("span", { children: [
						t.label,
						" ",
						/* @__PURE__ */ R("span", {
							className: "text-muted-foreground",
							children: [
								"(",
								t.providerName,
								t.linked ? " · linked" : "",
								")"
							]
						})
					] })]
				}, t.id);
			})]
		}), r ? /* @__PURE__ */ L("p", {
			role: "alert",
			className: "text-xs text-destructive",
			children: r
		}) : null]
	});
}
function g8({ page: e, onClose: t, workspace: r, target: i, clients: a, usableApps: o, accounts: s, onSaved: c, onRevoked: l, catalogIcons: u }) {
	let f = r.publicId, [p, m] = _(i === "full" ? null : i), h = i === "full" ? "full" : p, v = e?.tab, [y, b] = Mv("serverAppSearch", ""), x = g(null), S = g6(i === "full"), C = a.data ? a.data.gatewayOrigin + "/mcp" : null, w = h === "full" ? C : h?.url, [T, E] = _(!1), [D, O] = _(!1), [j, M] = _(null), [N, ee] = _(() => p ? Eb(p) : {
		name: "",
		toolMode: Ab,
		apps: []
	}), [te, ne] = _(/* @__PURE__ */ new Map()), [re, F] = _(!1), [ie, ae] = _(null), oe = g(/* @__PURE__ */ new Map()), se = new Map(o.map((e) => [e.app.id, e])), z = new Map(N.apps.map((e) => [e.appId, e])), ce = N.apps.filter((e) => !se.has(e.appId)), le = (e) => {
		let t = oe.current;
		if (t.has(e)) return;
		let n = new AbortController();
		t.set(e, n), Z.listAppTools(f, e, void 0, { signal: n.signal }).then((t) => {
			if (n.signal.aborted) return;
			let r = t.ok ? {
				status: "loaded",
				items: t.data.items
			} : {
				status: "error",
				message: d8(t.error)
			};
			ne((t) => new Map(t).set(e, r));
		});
	}, ue = (e) => {
		oe.current.delete(e), ne((t) => new Map(t).set(e, { status: "loading" })), le(e);
	};
	d(() => {
		let e = oe.current;
		return () => {
			for (let t of e.values()) t.abort();
			e.clear();
		};
	}, [oe]);
	let de = Db(N, se, s), fe = (e, t) => {
		if (ae(null), t) {
			if (z.has(e.app.id)) return;
			let t = Tb(e, s);
			ee((e) => ({
				...e,
				apps: [...e.apps, t]
			}));
		} else ee((t) => ({
			...t,
			apps: t.apps.filter((t) => t.appId !== e.app.id)
		}));
	}, pe = (e) => {
		ae(null), ee((t) => ({
			...t,
			apps: t.apps.map((t) => t.appId === e.appId ? e : t)
		}));
	}, me = (e) => {
		ae(null), ee((t) => ({
			...t,
			apps: t.apps.filter((t) => t.appId !== e)
		}));
	}, he = re || D, ge = p !== null && JSON.stringify(N) !== JSON.stringify(Eb(p)), _e = async () => !he && (!(ge || S.hasUnsaved || !h && (N.name.trim() || N.apps.length || N.toolMode !== "optimized")) || await k().dialogs.confirm("Discard unsaved server changes?", { initialFocus: "cancel" })), Ee = S.pending.length > 0, De = async () => {
		ae(null);
		let n = N.name.trim(), r = Ob(N.apps), i = p ? await Z.updateMcpConnection(f, p.id, {
			name: n,
			apps: r,
			toolMode: N.toolMode
		}) : await Z.createMcpConnection(f, {
			id: xb(),
			name: n,
			apps: r,
			toolMode: N.toolMode
		});
		return i.ok ? (U.add({
			type: "success",
			title: p ? `Updated server "${n}"` : `Created server "${n}"`
		}), p ? (m(i.data), ee(Eb(i.data))) : t(), c(), !0) : (ae(d8(i.error)), e?.select("details"), !1);
	}, ke = async () => {
		if (he) return;
		let t = !h || ge;
		if (t && !de.valid) ae(de.formError ?? "Check the permissions for each selected app."), e?.select("details");
		else if (Ee && (S.unconfirmed || !C)) e?.select("projects");
		else {
			F(!0);
			try {
				(!t || await De()) && Ee && !await S.submit() && e?.select("projects");
			} catch (e) {
				U.add({
					type: "error",
					title: "Could not save changes",
					description: e instanceof Error ? e.message : "Try again."
				});
			}
			F(!1);
		}
	}, Ae = async () => {
		if (!p || D) return;
		O(!0), M(null);
		let e = await Z.revokeMcpConnection(f, p.id);
		O(!1), e.ok ? (U.add({
			type: "success",
			title: `Revoked "${p.name}"`
		}), E(!1), t(), l()) : M(d8(e.error));
	}, V = h === "full", je = y.trim().toLowerCase(), H = o.filter(({ app: e }) => e.name.toLowerCase().includes(je)), Me = H.filter(({ app: e }) => V || z.has(e.id)), Ne = H.filter(({ app: e }) => !V && !z.has(e.id)), Pe = /* @__PURE__ */ R("form", {
		inert: he,
		noValidate: !0,
		id: "gateway-connection-form",
		className: "space-y-4",
		onSubmit: (e) => {
			e.preventDefault(), ke();
		},
		children: [
			ie ? /* @__PURE__ */ L("p", {
				role: "alert",
				className: "text-xs text-destructive",
				children: ie
			}) : null,
			/* @__PURE__ */ R("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ L(Oe, {
					htmlFor: "gateway-connection-name",
					children: V ? "Name" : "Name *"
				}), /* @__PURE__ */ L(B, {
					id: "gateway-connection-name",
					size: "sm",
					readOnly: V,
					required: !V,
					maxLength: 80,
					placeholder: "e.g. Read-only GitHub",
					value: V ? _2 : N.name,
					onChange: (e) => {
						ae(null), ee((t) => ({
							...t,
							name: e.target.value
						}));
					}
				})]
			}),
			V ? /* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ L("p", {
					className: "text-xs text-muted-foreground",
					children: "Includes all current and future apps and tools you can use."
				}), /* @__PURE__ */ L(P, {
					type: "button",
					size: "sm",
					variant: "outline",
					disabled: S.hasUnsaved,
					onClick: e?.create,
					children: "Create restricted server"
				})]
			}) : /* @__PURE__ */ R("div", {
				className: "@container space-y-2",
				children: [/* @__PURE__ */ R("div", { children: [/* @__PURE__ */ L("h3", {
					id: "gateway-connection-tool-mode",
					className: "text-sm font-medium",
					children: "Tool discovery"
				}), /* @__PURE__ */ L("p", {
					id: "gateway-discovery-help",
					className: "text-xs text-muted-foreground",
					children: "How agents find tools in this server."
				})] }), /* @__PURE__ */ L(Lr, {
					"aria-labelledby": "gateway-connection-tool-mode",
					"aria-describedby": "gateway-discovery-help",
					className: "grid @min-[32rem]:grid-cols-2",
					disabled: he,
					value: N.toolMode,
					onValueChange: (e) => {
						let t = jb.find((t) => t.value === e);
						t && ee((e) => ({
							...e,
							toolMode: t.value
						}));
					},
					children: jb.map(({ value: e, label: t, description: n }) => {
						let r = b8[e];
						return /* @__PURE__ */ R(Ir.Root, {
							value: e,
							className: "group flex min-w-0 cursor-pointer flex-col gap-1 rounded-lg border px-3 py-2.5 text-start outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-checked:border-info/60 data-checked:bg-info/5 data-disabled:cursor-default data-disabled:opacity-60",
							children: [/* @__PURE__ */ R("span", {
								className: "flex w-full flex-wrap items-center gap-1.5 text-sm font-medium",
								children: [
									/* @__PURE__ */ L(r, {
										"aria-hidden": !0,
										className: "size-4 text-muted-foreground group-data-checked:text-info"
									}),
									t,
									e === "optimized" && /* @__PURE__ */ L(Ke, {
										size: "sm",
										variant: "outline",
										children: "Recommended"
									}),
									/* @__PURE__ */ L(Ir.Indicator, {
										"aria-hidden": !0,
										className: "ms-auto grid size-4 place-items-center rounded-full bg-info text-white",
										children: /* @__PURE__ */ L(Ri, {
											className: "size-3",
											strokeWidth: 3
										})
									})
								]
							}), /* @__PURE__ */ L("span", {
								className: "text-xs leading-4 text-muted-foreground",
								children: n
							})]
						}, e);
					})
				})]
			}),
			/* @__PURE__ */ R("div", {
				className: "space-y-2",
				children: [
					o.length > 0 && /* @__PURE__ */ L(B, {
						size: "sm",
						"aria-label": "Search apps",
						placeholder: `Search ${o.length} apps…`,
						value: y,
						onChange: (e) => b(e.target.value),
						onKeyDown: (e) => {
							e.key === "Enter" && e.preventDefault();
						}
					}),
					je && N.apps.some((e) => de.appIssues.has(e.appId) && !H.some(({ app: t }) => t.id === e.appId)) && /* @__PURE__ */ L(P, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: () => b(""),
						children: "Clear search to review apps that need setup"
					}),
					ce.length > 0 ? /* @__PURE__ */ L("div", {
						className: "space-y-2",
						children: ce.map((e) => /* @__PURE__ */ R("div", {
							className: "flex items-center justify-between gap-3 rounded-lg border border-destructive/40 px-3 py-2",
							children: [/* @__PURE__ */ R("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ R("p", {
									className: "truncate text-sm font-medium text-foreground",
									children: [
										"Unavailable app (",
										e.appId,
										")"
									]
								}), /* @__PURE__ */ L("p", {
									className: "text-xs text-destructive",
									children: de.appIssues.get(e.appId)
								})]
							}), /* @__PURE__ */ L(P, {
								type: "button",
								size: "xs",
								variant: "outline",
								onClick: () => me(e.appId),
								children: "Remove"
							})]
						}, e.appId))
					}) : null,
					o.length === 0 ? /* @__PURE__ */ L("div", {
						className: "rounded-lg border border-border px-3 py-3",
						children: /* @__PURE__ */ L("p", {
							className: "text-xs text-muted-foreground",
							children: "No accessible apps are installed yet. Install an app from the Apps tab first."
						})
					}) : /* @__PURE__ */ R("div", {
						className: "space-y-4",
						children: [
							!H.length && /* @__PURE__ */ L("p", {
								className: "text-sm text-muted-foreground",
								children: "No matching apps."
							}),
							Me.length > 0 && /* @__PURE__ */ R("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ R("h3", {
									className: "text-xs text-muted-foreground",
									children: ["Can use · ", Me.length]
								}), Me.map((e) => {
									let { app: t } = e, n = z.get(t.id), r = Cb(e, s);
									return /* @__PURE__ */ L(m8, {
										app: t,
										account: wb(r, n?.runsAs),
										scope: n?.tools ?? { kind: "all" },
										icon: /* @__PURE__ */ L(hv, {
											source: Lm(t, u),
											size: "sm"
										}),
										checkbox: /* @__PURE__ */ L(En, {
											"aria-label": `Include ${t.name}`,
											checked: !0,
											disabled: V,
											onCheckedChange: (t) => fe(e, t === !0)
										}),
										state: te.get(t.id),
										load: () => le(t.id),
										retry: () => ue(t.id),
										onChange: n && !V ? (e) => pe({
											...n,
											tools: e
										}) : void 0,
										children: n && /* @__PURE__ */ L(h8, {
											appEntry: e,
											draft: n,
											options: r,
											issue: de.appIssues.get(t.id),
											onChange: pe
										})
									}, t.id);
								})]
							}),
							Ne.length > 0 && /* @__PURE__ */ R("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ R("h3", {
									className: "text-xs text-muted-foreground",
									children: ["Available to add · ", Ne.length]
								}), /* @__PURE__ */ L("div", {
									className: "divide-y rounded-lg border",
									children: Ne.map((e) => /* @__PURE__ */ R("label", {
										className: "flex cursor-pointer items-center gap-2.5 px-3 py-3 text-sm font-medium",
										children: [
											/* @__PURE__ */ L(En, {
												checked: !1,
												onCheckedChange: (t) => fe(e, t === !0)
											}),
											/* @__PURE__ */ L(hv, {
												source: Lm(e.app, u),
												size: "sm"
											}),
											/* @__PURE__ */ L(p8, {
												name: e.app.name,
												account: wb(Cb(e, s))
											})
										]
									}, e.app.id))
								})]
							})
						]
					})
				]
			})
		]
	});
	if (!h || !e) return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			e || _e().then((e) => {
				e && t();
			});
		},
		children: /* @__PURE__ */ R(we, {
			className: "max-w-2xl",
			showCloseButton: !re,
			children: [
				/* @__PURE__ */ R(Se, { children: [/* @__PURE__ */ L(Te, { children: "New workspace server" }), /* @__PURE__ */ L(be, { children: "Choose which apps, accounts, and tools this server can reach." })] }),
				/* @__PURE__ */ L(Ce, { children: Pe }),
				/* @__PURE__ */ R(xe, { children: [/* @__PURE__ */ L(ye, {
					render: /* @__PURE__ */ L(P, {
						size: "sm",
						variant: "outline",
						disabled: re
					}),
					children: "Cancel"
				}), /* @__PURE__ */ L(P, {
					size: "sm",
					type: "submit",
					form: "gateway-connection-form",
					disabled: re || !de.valid,
					children: re ? "Creating…" : "Create server"
				})] })
			]
		})
	});
	let Fe = (t) => {
		x.current?.scrollTo(0, 0), e.select(t);
	}, Ie = /* @__PURE__ */ R("div", {
		className: "flex items-center gap-2",
		children: [(ge || S.hasUnsaved) && /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "ghost-muted",
			disabled: he,
			onClick: () => {
				S.discard(), p && ee(Eb(p)), ae(null);
			},
			children: "Discard changes"
		}), /* @__PURE__ */ L(P, {
			size: "sm",
			onClick: () => void ke(),
			disabled: he || !Ee && !ge || S.unconfirmed && v === "projects",
			children: re ? S.recovering ? "Reconnecting…" : "Saving…" : S.retry && !ge ? S.retryRemoval ? "Retry" : "Retry sign-in" : "Save changes"
		})]
	});
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			e || _e().then((e) => {
				e && t();
			});
		},
		children: /* @__PURE__ */ R(Xe, { children: [/* @__PURE__ */ R("div", {
			className: "flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row",
			children: [/* @__PURE__ */ L(_y, {
				beforeLeaveWorkspace: _e,
				onClose: t,
				busy: he,
				name: "Workspace server",
				children: /* @__PURE__ */ L("nav", {
					"aria-label": "Workspace server settings",
					inert: he,
					className: "flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap",
					children: Object.keys(u1).map((e) => {
						let t = S8[e];
						return /* @__PURE__ */ L("div", {
							className: e === "authorizations" ? "grid md:mt-2 md:border-t md:pt-3" : "grid",
							children: /* @__PURE__ */ L(A, {
								active: v === e,
								icon: /* @__PURE__ */ L(t, { "aria-hidden": !0 }),
								label: u1[e],
								onSelect: () => Fe(e)
							})
						}, e);
					})
				})
			}), /* @__PURE__ */ R("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ L(vy, {
					kind: "Workspace server",
					picker: /* @__PURE__ */ L(yy, {
						kind: "server",
						current: h === "full" ? {
							id: null,
							name: _2
						} : h,
						items: [{
							id: null,
							name: _2
						}, ...e.connections],
						renderIcon: () => /* @__PURE__ */ L(ao, {
							"aria-hidden": !0,
							className: "size-4 shrink-0"
						}),
						disabled: he,
						onSelect: ({ id: t }) => void _e().then((n) => {
							n && e.switchTo(t);
						})
					}),
					section: u1[e.tab],
					actions: Ie,
					busy: he
				}), /* @__PURE__ */ R("div", {
					className: v === "projects" ? "flex min-h-0 flex-1 flex-col px-5 py-4 md:px-8" : "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
					ref: x,
					children: [
						/* @__PURE__ */ R("div", {
							className: v === "projects" ? "flex min-h-0 flex-1 flex-col gap-3" : "hidden",
							children: [C && /* @__PURE__ */ L("span", {
								className: "text-xs text-muted-foreground",
								children: "Where can agents use this server?"
							}), C && a.data ? /* @__PURE__ */ L(_6, {
								clients: a.data.clients,
								connection: h,
								workspace: r,
								url: C,
								busy: he,
								changes: S
							}) : /* @__PURE__ */ R(I, { children: [a.error ? /* @__PURE__ */ L("p", {
								role: "alert",
								children: a.error.message
							}) : /* @__PURE__ */ L(Y0, { label: "Loading projects" }), a.error && /* @__PURE__ */ L(P, {
								onClick: a.refresh,
								children: "Retry"
							})] })]
						}),
						v === "authorizations" && /* @__PURE__ */ L(mb, {
							workspacePublicId: f,
							query: a,
							target: h === "full" ? { kind: "full" } : {
								kind: "connection",
								id: h.id
							}
						}),
						/* @__PURE__ */ R("div", {
							className: v === "details" ? "space-y-5" : "hidden",
							children: [Pe, !V && /* @__PURE__ */ R(P, {
								size: "sm",
								variant: "ghost-muted",
								disabled: he,
								onClick: () => {
									M(null), E(!0);
								},
								children: [/* @__PURE__ */ L(Ho, {
									className: "size-3.5",
									"aria-hidden": !0
								}), "Revoke server"]
							})]
						}),
						v === "connect" && /* @__PURE__ */ L("div", {
							className: "space-y-4",
							children: w ? /* @__PURE__ */ R(I, { children: [
								h === "full" && /* @__PURE__ */ L("p", {
									className: "text-sm text-muted-foreground",
									children: "Full access includes all current and future apps you can use."
								}),
								ge && /* @__PURE__ */ L("p", {
									className: "text-sm",
									children: "This setup uses your saved permissions. Save changes to apply your edits."
								}),
								/* @__PURE__ */ L(n, {
									fallback: /* @__PURE__ */ L(Y0, { label: "Loading setup instructions" }),
									children: /* @__PURE__ */ L(x8, {
										endpoint: w,
										workspace: r.name,
										full: h === "full",
										serverName: n2(f, h === "full" ? null : h.id),
										onProjects: () => Fe("projects")
									})
								})
							] }) : a.error ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("p", {
								role: "alert",
								children: a.error.message
							}), /* @__PURE__ */ L(P, {
								onClick: a.refresh,
								children: "Retry"
							})] }) : /* @__PURE__ */ L(Y0, { label: "Loading MCP URL" })
						})
					]
				})]
			})]
		}), /* @__PURE__ */ L(Rn, {
			open: T,
			onOpenChange: (e) => {
				!e && !D && (E(!1), M(null));
			},
			children: /* @__PURE__ */ R(Un, { children: [
				/* @__PURE__ */ R(Hn, { children: [/* @__PURE__ */ R(Wn, { children: [
					"Revoke ",
					p?.name,
					"?"
				] }), /* @__PURE__ */ L(Bn, { children: "Every application using this server loses access on its next call. To revoke access for one application, open Authorizations." })] }),
				j ? /* @__PURE__ */ L("p", {
					role: "alert",
					className: "px-6 text-xs text-destructive",
					children: j
				}) : null,
				/* @__PURE__ */ R(Vn, { children: [/* @__PURE__ */ L(zn, {
					render: /* @__PURE__ */ L(P, {
						variant: "outline",
						disabled: D
					}),
					children: "Cancel"
				}), /* @__PURE__ */ L(P, {
					variant: "destructive",
					disabled: D,
					onClick: () => void Ae(),
					children: D ? "Revoking…" : "Revoke server"
				})] })
			] })
		})] })
	});
}
function _8({ workspace: e, gatewayOrigin: t, originFailed: n, clients: r, clientsRefreshing: i, connection: a, apps: o, catalogIcons: s, summary: c, onOpen: l }) {
	let u = T2(), d = a === "full" ? _2 : a.name;
	return /* @__PURE__ */ R("div", {
		className: `${pv} relative cursor-pointer first:rounded-t-xl last:rounded-b-xl hover:bg-accent/50`,
		onClick: (e) => {
			let t = e.target;
			e.currentTarget.contains(t) && !t.closest("[data-row-control]") && l(a === "full" ? null : a.id);
		},
		children: [
			/* @__PURE__ */ L("button", {
				type: "button",
				"aria-label": `Manage ${d}`,
				className: "absolute inset-0 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
			}),
			/* @__PURE__ */ L("span", {
				className: "min-w-0",
				children: /* @__PURE__ */ L("span", {
					className: "block truncate text-sm font-medium",
					children: d
				})
			}),
			/* @__PURE__ */ L("span", {
				className: "relative flex min-w-0 @max-[42rem]/gateway:row-start-2",
				children: a === "full" ? /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ R(tt, {
					render: /* @__PURE__ */ L("span", { className: "inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs text-muted-foreground" }),
					children: ["All apps ", /* @__PURE__ */ L("span", {
						className: "tabular-nums",
						children: o.length
					})]
				}), /* @__PURE__ */ R(et, {
					className: "max-w-xs",
					children: [/* @__PURE__ */ L("div", { children: c }), /* @__PURE__ */ L("div", { children: "Apps you add later are included." })]
				})] }) : /* @__PURE__ */ L(gv, {
					apps: o,
					catalogIcons: s,
					summary: c,
					label: "Apps"
				})
			}),
			/* @__PURE__ */ L("span", {
				"data-row-control": u ? "" : void 0,
				className: `relative min-w-0 text-xs text-muted-foreground @max-[42rem]/gateway:row-start-3 @max-[42rem]/gateway:empty:hidden ${u ? "cursor-auto" : ""}`,
				children: /* @__PURE__ */ L(E2, {
					clients: r,
					clientsRefreshing: i,
					connection: a,
					workspace: e,
					gatewayOrigin: t,
					originFailed: n
				})
			}),
			/* @__PURE__ */ L(qi, {
				"aria-hidden": !0,
				className: "size-4 text-muted-foreground @max-[42rem]/gateway:col-start-2 @max-[42rem]/gateway:row-start-1 @max-[42rem]/gateway:row-span-2"
			})
		]
	});
}
function v8({ workspace: e }) {
	return /* @__PURE__ */ L(y8, { workspace: e }, e.publicId);
}
function y8({ workspace: e }) {
	let t = X_(e.publicId, J_().gatewayConnectionsAtom(e.publicId)), n = X_(e.publicId, J_().gatewayConnectedClientsAtom(e.publicId)), r = T2(), [a, o] = _(!1), s = me({ select: (e) => e.hash }), c = me({ select: (e) => e.state.fideConnectionFromMcp }), l = c1(s), u = l?.workspace === e.publicId ? l : null, f = he(), p = (e, t = !0) => void f({
		hash: e,
		replace: t,
		search: !0,
		state: c ? { fideConnectionFromMcp: !0 } : {},
		resetScroll: !1,
		hashScrollIntoView: !1
	}), m = ge(), h = g(void 0), v = (t) => {
		h.current = t, p(s1(e.publicId, t), !1);
	}, y = () => {
		u && (c || h.current === u.id) ? m.history.back() : p("");
	};
	d(() => {
		let t = () => U_(e.publicId);
		return window.addEventListener("focus", t), () => window.removeEventListener("focus", t);
	}, [e.publicId]);
	let b = () => {
		t.refresh(), U_(e.publicId);
	}, x = /* @__PURE__ */ L("div", {
		className: "ms-2 flex min-w-0",
		children: /* @__PURE__ */ L(E0, { disabled: u !== null })
	});
	if (!t.data) return /* @__PURE__ */ R(I, { children: [
		u && /* @__PURE__ */ L(Ye, {
			title: "Workspace server",
			onClose: y,
			children: t.error ? /* @__PURE__ */ L(vv, {
				title: "Workspace servers",
				error: t.error,
				onRetry: b,
				unauthenticatedNoun: "workspace servers"
			}) : /* @__PURE__ */ L(Y0, { label: "Loading server" })
		}),
		t.error ? /* @__PURE__ */ L(vv, {
			title: "Workspace servers",
			titleAction: x,
			error: t.error,
			onRetry: b,
			unauthenticatedNoun: "workspace servers"
		}) : /* @__PURE__ */ L(Ge, {
			title: "Workspace servers",
			titleAction: x,
			children: /* @__PURE__ */ L(Y0, { label: "Loading workspace servers" })
		}),
		/* @__PURE__ */ L(nb, {}, "local")
	] });
	let { connections: S, resources: C, catalog: w } = t.data, T = C.apps.filter((e) => e.access.canUse), E = new Map(C.apps.map((e) => [e.app.id, e])), D = Im(w), O = T.map((e) => e.app), k = n.data?.gatewayOrigin ?? null, A = !!n.error, j = u ? u.id === null ? "full" : S.find((e) => e.id === u.id) : void 0, M = {
		workspace: e,
		clients: n,
		usableApps: T,
		accounts: C.accounts,
		onSaved: t.refresh,
		onRevoked: b,
		catalogIcons: D
	};
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R(Ge, {
			title: "Workspace servers",
			titleAction: x,
			description: "Combine workspace apps and choose which projects can use them.",
			headerAction: /* @__PURE__ */ R("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
					render: /* @__PURE__ */ L(P, {
						size: "icon-sm",
						variant: "outline",
						"aria-label": t.refreshing ? "Refreshing servers" : "Refresh servers",
						disabled: t.refreshing,
						onClick: b
					}),
					children: /* @__PURE__ */ L(Kn, { refreshing: t.refreshing })
				}), /* @__PURE__ */ L(et, {
					side: "top",
					children: "Refresh servers"
				})] }), /* @__PURE__ */ R(P, {
					size: "sm",
					variant: "outline",
					disabled: T.length === 0,
					onClick: () => o(!0),
					children: [/* @__PURE__ */ L(no, {
						className: "size-3.5",
						"aria-hidden": !0
					}), "Add server"]
				})]
			}),
			children: [T.length === 0 && /* @__PURE__ */ L("p", {
				className: "text-xs text-muted-foreground",
				children: "Install an app from the Apps tab to create a server."
			}), /* @__PURE__ */ R(cv, {
				kind: "connections",
				lastLabel: r ? `Use in ${r.name}` : void 0,
				children: [/* @__PURE__ */ L(_8, {
					workspace: e,
					gatewayOrigin: k,
					originFailed: A,
					clients: n.data?.clients ?? [],
					clientsRefreshing: n.refreshing,
					connection: "full",
					apps: O,
					catalogIcons: D,
					summary: O.map((e) => e.name).join(", ") || "No apps available yet.",
					onOpen: v
				}), S.map((t) => /* @__PURE__ */ L(_8, {
					workspace: e,
					gatewayOrigin: k,
					originFailed: A,
					clients: n.data?.clients ?? [],
					clientsRefreshing: n.refreshing,
					connection: t,
					apps: t.policy.apps.flatMap((e) => {
						let t = E.get(e.app)?.app;
						return t ? [t] : [];
					}),
					catalogIcons: D,
					summary: kb(t, E),
					onOpen: v
				}, t.id))]
			})]
		}),
		/* @__PURE__ */ L(mb, {
			workspacePublicId: e.publicId,
			query: n,
			target: {
				kind: "other",
				ids: new Set(S.map((e) => e.id))
			}
		}),
		/* @__PURE__ */ L(nb, { workspaceServers: k ? {
			url: k + "/mcp",
			names: [null, ...S.map((e) => e.id)].map((t) => n2(e.publicId, t))
		} : void 0 }, "local"),
		a && /* @__PURE__ */ L(g8, {
			...M,
			target: null,
			onClose: () => o(!1)
		}, e.publicId),
		!a && u && (j ? /* @__PURE__ */ i(g8, {
			...M,
			key: JSON.stringify([e.publicId, u.id]),
			target: j,
			onClose: y,
			page: {
				tab: u.tab,
				connections: S,
				switchTo: (t) => {
					h.current === u.id && (h.current = t), p(s1(e.publicId, t, u.tab));
				},
				create: () => o(!0),
				select: (t) => p(s1(e.publicId, u.id, t))
			}
		}) : /* @__PURE__ */ L(Ye, {
			title: "Workspace server",
			onClose: y,
			children: "This server is unavailable in the current workspace."
		}))
	] });
}
var b8, x8, S8, C8 = G((() => {
	Pv(), X0(), mv(), d1(), r1(), b2(), b6(), j2(), xy(), k0(), J(), fb(), _v(), Vm(), B_(), hb(), Nb(), yv(), b8 = {
		optimized: No,
		"per-app": ki,
		"all-tools": Ra,
		legacy: zo
	}, x8 = o(() => Promise.resolve().then(() => (u8(), i8))), S8 = {
		details: No,
		projects: ba,
		authorizations: Do,
		connect: ao
	};
})), w8 = /* @__PURE__ */ ei({ default: () => E8 });
function T8({ workspace: e }) {
	let t = J_();
	return ae(t.gatewayAccountsAtom(e.publicId)), ae(t.gatewayConnectionsAtom(e.publicId)), ae(t.gatewayConnectedClientsAtom(e.publicId)), null;
}
function E8(e) {
	if (!e.active) return /* @__PURE__ */ L(T8, { workspace: e.workspace });
	let { active: t, workspace: n, onOpenAppsTab: r } = e;
	return t === "Apps" ? /* @__PURE__ */ L(m6, { workspace: n }) : t === "Accounts" ? /* @__PURE__ */ L(wv, {
		workspace: n,
		onOpenAppsTab: r
	}) : /* @__PURE__ */ L(v8, { workspace: n });
}
var D8 = G((() => {
	Tv(), h6(), C8(), r1();
})), O8 = o(() => Promise.resolve().then(() => (D8(), w8)));
Vu(), v1(), Xp(), lm(), em(), xm(), w1(), A1();
function k8() {
	return typeof window < "u" && !!window.desktopBridge && (window.location.protocol === "t3code:" || window.location.protocol === "t3code-dev:");
}
function A8() {
	let e = im(), t = !!e.data?.user, { refetch: n } = e, r = Re(async ({ forceRefreshToken: e }) => {
		let r = tm();
		if (!t || !r) return null;
		try {
			let e = await r.$fetch("/convex/token", { method: "GET" }), t = e.error?.status;
			return t === 401 || t === 403 ? (n(), null) : e.data?.token ?? null;
		} catch {
			return null;
		}
	});
	return {
		isLoading: e.isPending,
		isAuthenticated: t,
		fetchAccessToken: r
	};
}
function j8({ origin: e, auth: t, convexConfigured: r, rawSession: i, convexIsAuthenticated: a, convexIsLoading: o, queriedWorkspaces: s, createWorkspaceMutation: c }) {
	let l = !!i.data?.user, u = l && a, f = i.data?.session.expiresAt, { refetch: p } = i;
	d(() => {
		if (f) return Yp(new Date(f).getTime(), p);
	}, [f, p]);
	let [m, h] = _(() => T1()), g = u ? s : void 0, v = g ? D1(g, m) : null, y = v?.publicId ?? null;
	d(() => {
		g && E1(y);
	}, [g, y]);
	let b = (e) => {
		h(e), E1(e);
	}, x = async (e) => {
		if (!c) throw Error("Fide workspaces require VITE_CONVEX_URL to be configured.");
		let t = await c({ name: e });
		return h(t.publicId), E1(t.publicId), t;
	}, S = async () => {
		let e = await t.signOut();
		return h(null), e;
	}, C = {
		id: i.data?.session.id ?? null,
		user: i.data?.user ? {
			id: i.data.user.id,
			email: i.data.user.email,
			name: i.data.user.name
		} : null,
		isPending: i.isPending,
		error: i.error,
		refetch: i.refetch
	};
	d(() => {
		if (!le()) return;
		h1.preload?.();
		let e = window.requestIdleCallback(() => {
			g1.preload?.();
		});
		return () => window.cancelIdleCallback(e);
	}, []);
	let w = !!(C.id && v);
	d(() => {
		w && _1.preload?.();
	}, [w]);
	let T = {
		configured: !0,
		convexConfigured: r,
		origin: e,
		auth: t,
		session: C,
		isAuthenticated: u,
		isAuthLoading: i.isPending || l && o,
		workspaces: g,
		workspace: v,
		selectWorkspace: b,
		createWorkspace: x,
		signOut: S
	};
	return bm(T), /* @__PURE__ */ R(vm, {
		value: T,
		children: [
			/* @__PURE__ */ L(J0, {}),
			u && C.id ? /* @__PURE__ */ L(_e, {
				resetKeys: [
					C.id,
					v?.publicId,
					v?.role
				],
				fallback: null,
				children: /* @__PURE__ */ L(M8, { workspace: v })
			}) : null,
			C.id && v ? /* @__PURE__ */ L(_e, {
				resetKeys: [C.id, v.publicId],
				fallback: null,
				children: /* @__PURE__ */ L(n, {
					fallback: null,
					children: /* @__PURE__ */ L(O8, { workspace: v })
				})
			}) : null
		]
	});
}
function M8({ workspace: e }) {
	return fu(C1.auth.linkedSocialProviders, {}), fu(C1.members.list, e ? { workspaceId: e.publicId } : "skip"), fu(C1.invites.list, e && e.role !== "member" ? { workspaceId: e.publicId } : "skip"), null;
}
function N8({ origin: e, auth: t }) {
	let n = im(), r = Nu(), i = !!n.data?.user && r.isAuthenticated, a = fu(C1.workspaces.list, i ? {} : "skip"), o = pu(C1.workspaces.create);
	return /* @__PURE__ */ L(j8, {
		origin: e,
		auth: t,
		convexConfigured: !0,
		rawSession: n,
		convexIsAuthenticated: r.isAuthenticated,
		convexIsLoading: r.isLoading,
		queriedWorkspaces: a,
		createWorkspaceMutation: o
	});
}
function P8({ origin: e, auth: t }) {
	let n = im();
	return /* @__PURE__ */ L(j8, {
		origin: e,
		auth: t,
		convexConfigured: !1,
		rawSession: n,
		convexIsAuthenticated: !1,
		convexIsLoading: !1,
		queriedWorkspaces: void 0,
		createWorkspaceMutation: null
	});
}
var F8 = { useAuth: A8 };
function I8() {
	if (m(am, []), !k8() || !Qp) return null;
	let e = tm();
	if (!e) return null;
	let t = nm();
	return t ? /* @__PURE__ */ L(Pu, {
		client: t,
		...F8,
		children: /* @__PURE__ */ L(N8, {
			origin: Qp,
			auth: e
		})
	}) : /* @__PURE__ */ L(P8, {
		origin: Qp,
		auth: e
	});
}
// src/skillSettings.ts
function L8(e, t, n, r) {
	let i = new Set(n.map((e) => e.toLowerCase())), a = (e) => i.has(e.toLowerCase());
	if (!t) {
		let t = e.disabledSkills.filter((e) => !a(e));
		return { disabledSkills: r ? t : [...t, ...n] };
	}
	let { disabledSkills: o, ...s } = e.projectSettingsOverrides[t] ?? {}, c = { ...Object.fromEntries(Object.entries(o ?? {}).filter(([e]) => !a(e))) };
	for (let t of n) r === Ut(e.disabledSkills, t) && (c[t] = !r);
	let l = Object.keys(c).length ? {
		...s,
		disabledSkills: c
	} : s;
	return { projectSettingsOverrides: { [t]: Object.keys(l).length ? l : null } };
}
function R8(e, t, n) {
	let r = t.trim().toLowerCase();
	return (!n || e.providers.some((e) => e === n)) && (e.name.toLowerCase().includes(r) || !!e.description?.toLowerCase().includes(r));
}
function z8(e, t) {
	return Tr(e) ? e : !t || /^[a-z][a-z0-9+.-]*:/i.test(e) || e.split(/[/\\]/).includes("..") ? null : Dr(e, t);
}
function B8(e, t, n) {
	let r = t ? e.workspaceSnapshots?.find((e) => e.cwd === t) : void 0;
	return (r?.skills ?? e.skills).find((i) => i.enabled && i.name.toLowerCase() === n.toLowerCase() && (r || q8(i, e.driver) !== "project" || t && Tr(i.path) && U8(i, e.driver, t) !== null));
}
function V8(e, t) {
	let n = [], r = [];
	for (let i of e.providers) {
		let a = t.find((e) => e.instanceId === i), o = a?.driver === "claudeAgent" && K8(e.name);
		(a?.driver === "codex" || a?.driver === "opencode" || a?.driver === "claudeAgent") && !o ? n.push(i) : r.push({
			id: i,
			plugin: o
		});
	}
	return {
		hides: n,
		ignores: r
	};
}
function H8(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = [], a = [];
	for (let o of e.providers) {
		let s = t.find((e) => e.instanceId === o), c = s && B8(s, n, e.name);
		if (!c) {
			i.push(o);
			continue;
		}
		let l = z8(c.path, n);
		if (!l) {
			a.push(o);
			continue;
		}
		let u = Er(l), d = r.get(u), f = q8(c, s.driver);
		d ? (d.providers.push(o), f === "plugin" && Object.assign(d, {
			source: c,
			origin: f,
			driver: s.driver
		})) : r.set(u, {
			path: l,
			source: c,
			origin: f,
			driver: s.driver,
			providers: [o]
		});
	}
	return {
		files: [...r.values()],
		missing: i,
		unsupported: a
	};
}
function U8(e, t, n) {
	let r = q8(e, t);
	if (!n || r !== "project" && r !== "other") return null;
	let i = z8(e.path, n);
	return i ? W8(i, n) : null;
}
function W8(e, t) {
	let n = Or(e, t);
	return !n || Tr(n) || n.split(/[/\\]/).some((e) => !e || e === ".." || e === ".") ? null : n;
}
function G8(e, t, n, r) {
	if (q8(e, t) !== "personal" || !Tr(e.path)) return null;
	let i = null;
	for (let t of r) if (t.environmentId === n) for (let n of [t.workspaceRoot, ...(t.trackedFolders ?? []).map((e) => e.path)]) {
		if (i && n.length <= i.cwd.length) continue;
		let t = W8(e.path, n);
		t && (i = {
			cwd: n,
			relativePath: t
		});
	}
	return i;
}
function K8(e) {
	return e.includes(":") && !e.toLowerCase().startsWith("anthropic-skills:");
}
function q8(e, t) {
	let n = e.path.replaceAll("\\", "/");
	if (n.includes("/skills/synced/") || e.name.toLowerCase().startsWith("anthropic-skills:")) return "synced";
	if (n.includes("/plugins/cache/") || t === "claudeAgent" && K8(e.name)) return "plugin";
	let r = Rr(e);
	return r === "repo" ? "project" : r === "app" || e.scope?.toLowerCase() === "plugin" || r === "other" && n.includes("/plugins/") ? "plugin" : r;
}
function J8(e, t, n) {
	let r = new Map(t.map((e) => {
		let t = n ? e.workspaceSnapshots?.find((e) => e.cwd === n) : void 0, r = /* @__PURE__ */ new Map();
		for (let n of t?.skills ?? e.skills) {
			if (!n.enabled) continue;
			let i = q8(n, e.driver);
			(i !== "project" || t) && r.set(n.name.toLowerCase(), i);
		}
		return [e.instanceId, r];
	})), i = [], a = [], o = [], s = [], c = [], l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = new Set(t.providers.map((e) => r.get(e)?.get(t.name.toLowerCase()))), n = e.size === 1 ? [...e][0] : void 0;
		if (e.has("project")) i.push(t);
		else if (e.has("personal")) a.push(t);
		else if (n === "synced") o.push(t);
		else if (n === "system") {
			let e = t.providers.length === 1 ? t.providers[0] : "";
			u.set(e, [...u.get(e) ?? [], t]);
		} else if (n === "plugin") {
			let e = t.name.indexOf(":"), n = t.name.slice(0, e);
			if (e < 1) c.push(t);
			else {
				let e = l.get(n.toLowerCase());
				e ? e.skills.push(t) : l.set(n.toLowerCase(), {
					prefix: n,
					skills: [t]
				});
			}
		} else s.push(t);
	}
	let d = [...l.values()].filter(({ skills: e }) => (e.length === 1 && c.push(...e), e.length > 1)).toSorted((e, t) => e.prefix.localeCompare(t.prefix)), f = (e) => [...new Set(e.flatMap((e) => e.providers))];
	return [
		{
			id: "project",
			title: "Project skills",
			hint: "Lives in this repo",
			skills: i
		},
		{
			id: "personal",
			title: "Personal skills",
			hint: "Across all projects",
			skills: a
		},
		...d.map(({ prefix: e, skills: t }) => ({
			id: "plugin:" + e.toLowerCase(),
			title: e,
			hint: "Plugin",
			skills: t,
			providers: f(t),
			prefix: e
		})),
		{
			id: "plugins",
			title: d.length ? "Other plugins" : "Plugins",
			hint: "",
			skills: c.toSorted((e, t) => e.name.localeCompare(t.name)),
			providers: f(c)
		},
		{
			id: "synced",
			title: "From your Claude account",
			hint: "",
			skills: o,
			providers: f(o),
			prefix: "anthropic-skills"
		},
		...[...u].map(([e, t]) => ({
			id: "builtin:" + e,
			title: "Built-in skills",
			hint: "",
			skills: t,
			providers: f(t),
			collapsed: !0
		})),
		{
			id: "other",
			title: "Other skills",
			hint: "",
			skills: s
		}
	].filter((e) => e.skills.length);
}
function Y8(e, t) {
	return t && e.toLowerCase().startsWith(t.toLowerCase() + ":") ? e.slice(t.length + 1) : e;
}
var X8 = G((() => {}));
// src/skillSource.ts
function Z8(e, t, n) {
	let { environmentId: r, cwd: i, relativePath: a } = e;
	n !== Ur(r, i, a) && (Gr(r, i, a, n, t), zr(e, n));
}
var Q8 = G((() => {}));
// src/SkillDetails.tsx
function $8({ choices: e, name: t, environmentName: n, onClose: r, actions: i, children: a }) {
	let [o, s] = _(!1), c = (t, n = []) => ({
		id: t,
		name: t,
		provider: n.length === 1 ? e?.providers.find(({ instanceId: e }) => e === n[0]) : void 0
	});
	return /* @__PURE__ */ L(ve, {
		open: !0,
		onOpenChange: (e) => {
			e || r();
		},
		children: /* @__PURE__ */ L(Xe, { children: /* @__PURE__ */ R("div", {
			className: "flex min-h-0 flex-1 flex-col bg-background text-sm",
			children: [/* @__PURE__ */ R("header", {
				className: "flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b py-1.5 ps-3 pe-2",
				children: [
					/* @__PURE__ */ L(Te, {
						className: "sr-only",
						children: t
					}),
					/* @__PURE__ */ L(be, {
						className: "sr-only",
						children: "Skill preview and source for the selected environment and project scope."
					}),
					/* @__PURE__ */ R("div", {
						className: "flex min-w-0 flex-1 items-center gap-1",
						children: [n && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
							className: "min-w-0 ps-2",
							children: n
						}), /* @__PURE__ */ L("span", {
							"aria-hidden": !0,
							className: "ps-2 text-muted-foreground",
							children: "/"
						})] }), e ? /* @__PURE__ */ L(yy, {
							kind: "skill",
							current: c(t, e.skills.find((e) => e.name === t)?.providers),
							items: e.skills.map((e) => c(e.name, e.providers)),
							renderIcon: ({ provider: e }) => e ? /* @__PURE__ */ L(Je, {
								driverKind: e.driver,
								displayName: e.displayName ?? e.instanceId,
								iconClassName: "size-4"
							}) : /* @__PURE__ */ L(vo, {
								"aria-hidden": !0,
								className: "size-4 shrink-0"
							}),
							onSelect: (t) => e.open(t.name)
						}) : /* @__PURE__ */ L("span", {
							className: "truncate ps-2",
							children: t
						})]
					}),
					i,
					/* @__PURE__ */ L(qe, {})
				]
			}), a(o, s)]
		}) })
	});
}
function ex({ children: e }) {
	return /* @__PURE__ */ L("div", {
		className: "scrollbar-gutter-both min-h-0 flex-1 overflow-y-auto overscroll-contain",
		children: /* @__PURE__ */ L("div", {
			className: "mx-auto w-full max-w-3xl space-y-6 px-5 py-6 md:py-8",
			children: e
		})
	});
}
function tx({ raw: e, setRaw: t, skill: n, environmentId: r, root: i, initialProvider: a }) {
	let o = se(Zt.configValueAtom(r)), { files: s, missing: c, unsupported: l } = H8(n, o?.providers ?? [], i), [u, d] = _(null), f = s.find((e) => e.path === u) ?? s.find((e) => e.providers.some((e) => e === a)) ?? s[0];
	f && f.path !== u && d(f.path);
	let p = (e) => {
		let t = o?.providers.find((t) => t.instanceId === e);
		return /* @__PURE__ */ R("span", {
			className: "inline-flex items-center gap-1.5",
			children: [t && /* @__PURE__ */ L(Je, {
				driverKind: t.driver,
				displayName: t.displayName ?? e,
				size: "compact"
			}), t?.displayName ?? e]
		}, e);
	}, m = i ?? o?.cwd, h = Be(), g = f ? G8(f.source, f.driver, r, h) : null, v = g?.cwd ?? m, y = g?.relativePath ?? (f ? U8(f.source, f.driver, i) : null);
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		className: ke("shrink-0 space-y-2 px-5 py-3 empty:hidden", f && "border-b"),
		children: [m && n.providers.map((e) => /* @__PURE__ */ L(nx, {
			instanceId: e,
			provider: o?.providers.find((t) => t.instanceId === e),
			environmentId: r,
			root: i,
			cwd: m,
			missing: c.includes(e)
		}, JSON.stringify([
			e,
			m,
			n.name
		]))), l.map((e) => /* @__PURE__ */ R("p", {
			className: "text-xs text-muted-foreground",
			children: [p(e), " didn’t return a local file path."]
		}, e))]
	}), f && v && o ? /* @__PURE__ */ L(ix, {
		raw: e,
		setRaw: t,
		origin: f.origin,
		projectPath: y,
		environmentId: r,
		cwd: v,
		path: f.path,
		editors: o.availableEditors,
		description: f.source.description ?? n.description,
		providers: /* @__PURE__ */ L("div", {
			className: "flex min-w-0 flex-wrap items-center gap-2 text-muted-foreground",
			children: s.length > 1 ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R(ln, {
				value: f.path,
				onValueChange: (e) => {
					e !== null && d(e);
				},
				children: [/* @__PURE__ */ L(mn, {
					"aria-label": "Skill file",
					size: "sm",
					className: "w-auto",
					children: /* @__PURE__ */ L(hn, { children: /* @__PURE__ */ L("span", {
						className: "flex gap-2",
						children: f.providers.map(p)
					}) })
				}), /* @__PURE__ */ L(pn, { children: s.map((e) => /* @__PURE__ */ L(fn, {
					value: e.path,
					children: /* @__PURE__ */ R("span", {
						className: "flex min-w-0 flex-col gap-1",
						children: [/* @__PURE__ */ L("span", {
							className: "flex flex-wrap gap-2",
							children: e.providers.map(p)
						}), /* @__PURE__ */ L("span", {
							className: "break-all font-mono text-xs text-muted-foreground",
							children: e.path
						})]
					})
				}, e.path)) })]
			}), e && /* @__PURE__ */ L("span", {
				className: "text-xs",
				children: "Edits apply only to this file"
			})] }) : /* @__PURE__ */ R(I, { children: [f.providers.length > 1 && /* @__PURE__ */ L("span", {
				className: "text-xs",
				children: "Shared by"
			}), f.providers.map(p)] })
		})
	}, JSON.stringify([
		r,
		v,
		f.path,
		y
	])) : !m || !n.providers.length ? /* @__PURE__ */ L(ex, { children: /* @__PURE__ */ L("p", {
		role: "status",
		children: "The provider or folder for this skill is unavailable."
	}) }) : null] });
}
function nx({ environmentId: e, instanceId: t, provider: n, root: r, cwd: i, missing: a }) {
	let { scanning: o } = qr({
		environmentId: e,
		instanceId: t,
		gitCwd: r ?? (n?.catalogDigest === n?.loadedCatalogDigest ? null : i)
	});
	return a ? /* @__PURE__ */ L(rx, {
		environmentId: e,
		instanceId: t,
		cwd: i,
		scanning: o,
		name: n?.displayName ?? t
	}) : null;
}
function rx({ name: e, environmentId: t, instanceId: n, cwd: r, scanning: i }) {
	let a = tn(Zt.refreshProviders), [o, s] = _(!0), c = Re(async () => {
		s(!0), await a({
			environmentId: t,
			input: {
				instanceId: n,
				cwd: r,
				fresh: !0
			}
		}), s(!1);
	});
	return d(() => {
		c();
	}, [c]), o || i ? /* @__PURE__ */ L(Y0, { label: "Finding skill file" }) : /* @__PURE__ */ R("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ R("p", {
			role: "status",
			className: "text-sm text-muted-foreground",
			children: [e, " listed this skill but didn’t return its file for this folder."]
		}), /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			onClick: () => void c(),
			children: "Rescan skills"
		})]
	});
}
function ix({ origin: e, projectPath: t, raw: r, environmentId: i, cwd: a, path: o, editors: s, description: c, providers: l, setRaw: u }) {
	let d = Gt(), f = t ?? o, p = Kr(i, a, f, !0, d), m = se(Wr(i, a, f)), [h, g] = _(!1), v = Re((e, t, n) => g(n === !0)), y = $t(i, Mt) ? p.data?.truncated ? "Only part of this file was loaded." : e === "system" || e === "synced" || e === "plugin" ? "This skill is managed by its provider." : t ? p.data?.readOnly ? "The environment marked this file as read-only." : null : e === "personal" ? "This personal skill is outside T3’s projects and tracked folders. To edit it here, add its containing folder as a project on this environment." : "Select the project that contains this skill to edit it." : "This connection lacks file write permission.", b = !y && !p.error, x = {
		environmentId: i,
		cwd: a,
		relativePath: f
	}, S = xr((e) => e.wordWrap), C = Jr(i, s), [w, T] = _(null);
	return /* @__PURE__ */ R(I, { children: [
		/* @__PURE__ */ R("div", {
			className: "flex min-h-11 shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b px-5 py-1.5",
			children: [
				l,
				r && /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, {
					render: /* @__PURE__ */ L("span", {
						tabIndex: 0,
						className: "min-w-0 flex-1 basis-40 truncate font-mono text-xs text-muted-foreground"
					}),
					children: o
				}), /* @__PURE__ */ L(et, { children: /* @__PURE__ */ L("span", {
					className: "break-all font-mono",
					children: o
				}) })] }),
				/* @__PURE__ */ R("div", {
					className: "ms-auto flex shrink-0 items-center gap-2",
					children: [
						r && p.data && /* @__PURE__ */ L("span", {
							role: "status",
							className: "text-xs text-muted-foreground",
							children: b ? p.changedOnDisk ? p.isOverwriting ? "Saving…" : "Unsaved changes" : m?.saved === !1 ? h ? /* @__PURE__ */ R("span", {
								className: "flex items-center gap-2 text-destructive",
								children: ["Unsaved changes", /* @__PURE__ */ L(P, {
									size: "xs",
									variant: "outline",
									onClick: () => zr(x, m.data.contents),
									children: "Retry save"
								})]
							}) : "Saving…" : "Saved" : "Read-only"
						}),
						/* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, { render: /* @__PURE__ */ L(P, {
							size: "icon-sm",
							variant: "ghost",
							"aria-label": "Reload file",
							disabled: p.isPending || m?.saved === !1,
							onClick: () => p.refresh(),
							children: /* @__PURE__ */ L(co, { "aria-hidden": !0 })
						}) }), /* @__PURE__ */ L(et, { children: "Reload file" })] }),
						/* @__PURE__ */ R(rr, {
							"aria-label": "Skill view",
							value: [r ? "source" : "preview"],
							onValueChange: (e) => {
								let t = e[0];
								(t === "preview" || t === "source") && u(t === "source");
							},
							children: [/* @__PURE__ */ L(nr, {
								value: "preview",
								children: "Preview"
							}), /* @__PURE__ */ L(nr, {
								value: "source",
								children: "Source"
							})]
						}),
						s.length > 0 && /* @__PURE__ */ L(P, {
							variant: "outline",
							size: "sm",
							onClick: async () => {
								let e = await C(o, { exactPath: !0 });
								T(e._tag === "Failure" ? Yt(e.cause, d) : null);
							},
							children: "Open in editor"
						})
					]
				})
			]
		}),
		r && b && p.changedOnDisk && /* @__PURE__ */ R("div", {
			role: "status",
			className: "flex shrink-0 flex-wrap items-center gap-2 border-b px-5 py-2 text-xs",
			children: [
				/* @__PURE__ */ L("span", {
					className: "flex-1",
					children: "This file changed on disk while you were editing."
				}),
				/* @__PURE__ */ L(P, {
					size: "xs",
					variant: "outline",
					disabled: p.isOverwriting,
					onClick: () => Vr(x, v),
					children: "Overwrite file"
				}),
				/* @__PURE__ */ L(P, {
					size: "xs",
					variant: "outline",
					disabled: p.isOverwriting,
					onClick: () => {
						Br(x), g(!1), p.refresh();
					},
					children: "Discard my edits and reload"
				})
			]
		}),
		r && y && p.data && /* @__PURE__ */ L("p", {
			className: "shrink-0 border-b px-5 py-2 text-xs text-muted-foreground",
			children: y
		}),
		w && /* @__PURE__ */ L("p", {
			role: "alert",
			className: "shrink-0 border-b px-5 py-2 text-destructive",
			children: w
		}),
		p.error ? /* @__PURE__ */ L(ex, { children: /* @__PURE__ */ L("p", {
			role: "alert",
			children: p.error
		}) }) : p.data ? r ? /* @__PURE__ */ L(n, {
			fallback: /* @__PURE__ */ L(Y0, { label: "Opening editor" }),
			children: /* @__PURE__ */ L("div", {
				className: "flex min-h-0 flex-1 flex-col overflow-hidden",
				children: b && t ? /* @__PURE__ */ L(ax, {
					target: x,
					contents: p.data.contents,
					wordWrap: S,
					onPendingChange: v
				}) : /* @__PURE__ */ L(Qn, {
					path: f,
					contents: p.data.contents,
					wordWrap: S
				})
			})
		}) : /* @__PURE__ */ R(ex, { children: [
			c && /* @__PURE__ */ L("p", {
				className: "border-b pb-6 leading-relaxed text-muted-foreground wrap-anywhere",
				children: c
			}),
			p.data.truncated && /* @__PURE__ */ L("p", { children: "Preview truncated" }),
			/* @__PURE__ */ L("article", {
				className: "chat-markdown text-sm leading-relaxed wrap-anywhere",
				children: zv(tr(p.data.contents))
			})
		] }) : /* @__PURE__ */ L(ex, { children: /* @__PURE__ */ L(Y0, { label: "Loading skill file" }) })
	] });
}
function ax({ target: e, contents: t, wordWrap: n, onPendingChange: r }) {
	Hr(e, r);
	let { resolvedTheme: i } = Qe(), [a, o] = _({
		contents: t,
		revision: 0
	});
	return t !== a.contents && o({
		contents: t,
		revision: a.revision + 1
	}), /* @__PURE__ */ L(Qn, {
		path: e.relativePath,
		contents: t,
		wordWrap: n,
		onChange: (n) => {
			Z8(e, t, n), o({
				contents: n,
				revision: a.revision
			});
		}
	}, i + a.revision);
}
var ox = G((() => {
	J(), xy(), Vv(), X0(), X8(), Q8();
})), sx = /* @__PURE__ */ ei({ SkillsPanel: () => lx });
function cx({ reach: e, providerName: t, label: n, checked: r, disabled: i, onChange: a }) {
	let o = fx.format(e.hides.map(t)), s = fx.format(e.ignores.map(({ id: e }) => t(e)));
	if (!e.hides.length && r) return /* @__PURE__ */ L(gn, {
		render: /* @__PURE__ */ L("span", {
			tabIndex: 0,
			className: "cursor-default rounded-xs text-xs text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
		}),
		label: e.ignores.every(({ plugin: e }) => e) ? `Plugin skills can’t be turned off here. Manage the plugin in ${s}.` : `${s} can’t turn off individual skills.`,
		children: "Always on"
	});
	let c = /* @__PURE__ */ L(y, {
		"aria-label": n,
		checked: r,
		disabled: i,
		onCheckedChange: a
	}), l = s && `${s} can still use it when it’s off.`, u = l ? o ? `Applies to ${o}. ${l}` : l : e.hides.length > 1 ? `Applies to ${o}` : null;
	return u ? /* @__PURE__ */ L(gn, {
		render: /* @__PURE__ */ L("span", { className: "inline-flex" }),
		label: u,
		children: c
	}) : c;
}
function lx({ selected: e }) {
	let t = he(), n = ge(), r = g(null);
	function i(n) {
		e && r.current !== e || (r.current = n), t({
			hash: a1(n),
			replace: e !== null,
			search: !0,
			resetScroll: !1,
			hashScrollIntoView: !1
		});
	}
	function a() {
		r.current === e ? n.history.back() : t({
			hash: "skills",
			search: !0,
			replace: !0,
			resetScroll: !1,
			hashScrollIntoView: !1
		});
	}
	return /* @__PURE__ */ L(ux, {
		selected: e,
		open: i,
		back: a
	});
}
function ux(e) {
	let { environment: t, scope: n } = ot(), r = n.kind === "checkout" || n.kind === "project" ? n.members : void 0;
	if (!t || n.environmentIds.length !== 1 || r && r.length !== 1) {
		let t = n.kind === "unavailable" ? n.message : "Select one connected environment or checkout to manage skills.";
		return /* @__PURE__ */ R(I, { children: [e.selected && /* @__PURE__ */ L($8, {
			name: e.selected,
			onClose: e.back,
			children: () => /* @__PURE__ */ L(ex, { children: t })
		}), /* @__PURE__ */ L(Ue, {
			showScope: !1,
			children: /* @__PURE__ */ L(Ge, {
				title: "Skills found in your agents",
				children: /* @__PURE__ */ L(We, { title: t })
			})
		})] });
	}
	let a = r?.[0]?.id;
	return /* @__PURE__ */ i(dx, {
		...e,
		key: JSON.stringify([t.environmentId, a]),
		environmentLabel: t.label,
		environmentId: t.environmentId,
		scopeLabel: n.kind === "checkout" || n.kind === "project" ? n.group.displayName : "All projects",
		projectId: a,
		root: r?.[0]?.workspaceRoot
	});
}
function dx({ back: e, selected: t, open: n, environmentId: r, scopeLabel: i, environmentLabel: a, projectId: o, root: s }) {
	let c = Gt(), l = Xt(Zt.toolsList({
		environmentId: r,
		input: o ? { projectId: o } : {}
	}), c), u = se(Zt.settingsValueAtom(r)), d = se(Zt.configValueAtom(r)), f = d?.providers, p = $t(r, Nt), m = Jt(r), h = Pt(m, "disabledSkills"), [g, v] = _(!1), [y, b] = Mv("skillSearch", ""), [x, S] = Mv("skillProvider", ""), C = l.data?.skills ?? [], w = C.find((e) => e.name === t), T = new Map(f?.map((e) => [e.instanceId, e])), E = [.../* @__PURE__ */ new Set([...(f ?? []).filter((e) => e.enabled && e.installed).map((e) => e.instanceId), ...C.flatMap((e) => e.providers)])], D = E.find((e) => e === x) ?? "", O = (e) => T.get(e)?.displayName ?? e, k = (e) => {
		let t = T.get(e);
		return /* @__PURE__ */ R("span", {
			className: "inline-flex min-w-0 items-center gap-2",
			children: [t && /* @__PURE__ */ L(Je, {
				driverKind: t.driver,
				displayName: O(e),
				size: "compact"
			}), /* @__PURE__ */ L("span", {
				className: "truncate",
				children: O(e)
			})]
		});
	}, A = y.trim(), j = C.filter((e) => R8(e, y, D)), M = !!(A || D), N = J8(C, f ?? [], s).map((e) => ({
		...e,
		skills: e.skills.filter((e) => j.includes(e))
	})).filter((e) => e.skills.length > 0), [ee, te] = _(() => /* @__PURE__ */ new Set()), ne = o ? u?.projectSettingsOverrides[o]?.disabledSkills : void 0, re = !u || !p || h || g || l.isPending;
	function F(e, t) {
		u && !re && (v(!0), Qt(r, (n) => L8(n, o, [e], t), c).then((n) => {
			n._tag === "Failure" && U.add({
				type: "error",
				title: `Couldn’t turn ${t ? "on" : "off"} ${e}`,
				description: Yt(n.cause, c)
			});
		}).finally(() => v(!1)));
	}
	async function ie(e, t, n = !1) {
		let s = e.map((e) => e.name);
		v(!0);
		let l = await Qt(r, (e) => L8(e, o, s, t), c);
		v(!1);
		let u = `${s.length} ${s.length === 1 ? "skill" : "skills"}`;
		if (l._tag === "Failure") {
			U.add({
				type: "error",
				title: `Couldn’t turn ${t ? "on" : "off"} ${u}`
			});
			return;
		}
		if (n) return;
		let d = new Set(e.flatMap((e) => V8(e, f ?? []).hides.map(O))), p = U.add({
			type: "success",
			title: `Turned ${t ? "on" : "off"} ${u}`,
			description: `${o ? i : a} · ${fx.format(d)}`,
			actionProps: {
				children: "Undo",
				onClick: () => {
					U.close(p), ie(e, !t, !0);
				}
			}
		});
	}
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R(Ue, {
		showScope: !1,
		children: [
			/* @__PURE__ */ R("div", {
				className: "flex items-center gap-2 px-3 sm:px-4",
				children: [
					/* @__PURE__ */ R(Yr, {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ L(Xr, { children: /* @__PURE__ */ L(xo, { "aria-hidden": !0 }) }), /* @__PURE__ */ L(Zr, {
							type: "search",
							"aria-label": "Search skills",
							placeholder: "Search skills…",
							value: y,
							onChange: (e) => b(e.target.value)
						})]
					}),
					C.length > 0 && /* @__PURE__ */ R(ln, {
						value: D,
						onValueChange: (e) => {
							e !== null && S(e);
						},
						children: [/* @__PURE__ */ L(mn, {
							"aria-label": "Filter by provider",
							className: "w-auto min-w-40 max-w-[45%]",
							children: /* @__PURE__ */ L(hn, { children: D ? k(D) : "All providers" })
						}), /* @__PURE__ */ L(pn, { children: ["", ...E].map((e) => /* @__PURE__ */ L(fn, {
							value: e,
							children: /* @__PURE__ */ R("span", {
								className: "flex items-center gap-2",
								children: [e ? k(e) : "All providers", /* @__PURE__ */ L("span", {
									className: "text-xs text-muted-foreground tabular-nums",
									children: C.filter((t) => R8(t, y, e)).length
								})]
							})
						}, e)) })]
					}),
					/* @__PURE__ */ L(P, {
						variant: "outline",
						size: "icon-sm",
						"aria-label": "Refresh skills",
						disabled: l.isPending,
						onClick: l.refresh,
						children: /* @__PURE__ */ L(Kn, { refreshing: l.isPending })
					})
				]
			}),
			/* @__PURE__ */ R("div", {
				className: "space-y-2 px-3 sm:px-4",
				children: [
					/* @__PURE__ */ R("h2", {
						className: "flex items-center gap-2 text-base font-semibold",
						children: [/* @__PURE__ */ L(kr, {
							kind: Sr(d),
							className: "size-4 text-muted-foreground",
							"aria-hidden": !0
						}), a]
					}),
					/* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: "Changes apply when an agent session next starts. Turning a skill off doesn’t delete its files."
					}),
					(!p || h) && /* @__PURE__ */ L("p", {
						className: "text-xs text-muted-foreground",
						children: p ? m ? `Managed by ${m.organization}.` : "Managed by your organization." : "This connection lacks permission to change settings on the selected environment."
					})
				]
			}),
			l.error ? /* @__PURE__ */ L("p", {
				role: "alert",
				children: l.error
			}) : l.data ? j.length ? N.map((e) => {
				let t = e.providers?.length === 1, r = [e.hint, ...(e.providers ?? []).map(O)].filter(Boolean).join(" · "), i = M || (e.collapsed ?? !1) === ee.has(e.id), a = e.skills.filter((e) => V8(e, f ?? []).hides.length > 0);
				return /* @__PURE__ */ R("section", {
					className: "space-y-3 @container/skills",
					children: [/* @__PURE__ */ R("h3", {
						className: "flex flex-wrap items-center gap-2 px-3 text-sm text-muted-foreground sm:px-4",
						children: [/* @__PURE__ */ R("button", {
							type: "button",
							"aria-expanded": i,
							disabled: M,
							className: "flex min-w-0 cursor-pointer flex-wrap items-center gap-2 rounded-sm text-start outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-default disabled:text-muted-foreground",
							onClick: () => {
								let t = new Set(ee);
								t.delete(e.id) || t.add(e.id), te(t);
							},
							children: [
								!M && /* @__PURE__ */ L(qi, {
									"aria-hidden": !0,
									className: i ? "size-3.5 rotate-90" : "size-3.5"
								}),
								e.providers?.map((e) => {
									let t = T.get(e);
									return t && /* @__PURE__ */ L(Je, {
										driverKind: t.driver,
										displayName: O(e),
										size: "compact"
									}, e);
								}),
								/* @__PURE__ */ R("span", {
									className: "wrap-anywhere",
									children: [
										e.title,
										" · ",
										e.skills.length
									]
								}),
								/* @__PURE__ */ L("span", {
									className: "text-xs",
									children: r
								})
							]
						}), a.length > 1 && /* @__PURE__ */ L("span", {
							className: "ms-auto flex gap-1",
							children: [!1, !0].map((t) => {
								let n = a.filter((e) => e.settingsEnabled !== t), i = t ? "on" : "off", o = M ? `Turn ${i} ${n.length} shown` : `Turn all ${i}`;
								return n.length > 0 && /* @__PURE__ */ L(P, {
									size: "xs",
									variant: "ghost",
									"aria-label": `${o}: ${e.title}${r && `, ${r}`}`,
									disabled: re,
									onClick: () => void ie(n, t),
									children: o
								}, i);
							})
						})]
					}), i && /* @__PURE__ */ R(Qr, {
						className: t ? "@min-[32rem]/skills:grid @min-[32rem]/skills:grid-cols-[25%_minmax(0,1fr)_auto]" : "@min-[32rem]/skills:grid @min-[32rem]/skills:grid-cols-[25%_minmax(0,1fr)_fit-content(32%)_auto]",
						children: [/* @__PURE__ */ R("div", {
							className: "@max-[32rem]/skills:hidden col-span-full grid-cols-subgrid gap-3 px-4 py-2 text-xs text-muted-foreground/75 @min-[32rem]/skills:grid",
							children: [
								/* @__PURE__ */ L("span", { children: "Skill" }),
								/* @__PURE__ */ L("span", { children: "Description" }),
								!t && /* @__PURE__ */ L("span", { children: "Providers" })
							]
						}), e.skills.map((r) => {
							let i = V8(r, f ?? []), a = Object.keys(ne ?? {}).some((e) => e.toLowerCase() === r.name.toLowerCase());
							return /* @__PURE__ */ R("div", {
								className: "relative @max-[32rem]/skills:flex min-h-11 items-center gap-3 px-3 py-2 hover:bg-accent/50 sm:px-4 @min-[32rem]/skills:grid @min-[32rem]/skills:col-span-full @min-[32rem]/skills:grid-cols-subgrid",
								children: [
									/* @__PURE__ */ L("button", {
										type: "button",
										"aria-label": `View ${r.name}`,
										className: "absolute inset-0 cursor-pointer rounded-md focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-ring",
										onClick: () => n(r.name)
									}),
									/* @__PURE__ */ R("div", {
										className: "pointer-events-none min-w-0 flex-1 @min-[32rem]/skills:contents",
										children: [
											/* @__PURE__ */ R("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ L("p", {
													className: r.settingsEnabled || !i.hides.length ? "truncate text-sm font-medium" : "truncate text-sm text-muted-foreground",
													children: Y8(r.name, e.prefix)
												}), o && /* @__PURE__ */ L("span", {
													className: "text-xs text-muted-foreground",
													children: a ? "Set for this project" : "Inherited from environment"
												})]
											}),
											/* @__PURE__ */ L("p", {
												className: "truncate text-xs text-muted-foreground",
												children: r.description || "No description yet."
											}),
											!t && /* @__PURE__ */ L("div", {
												className: "flex min-w-0 flex-wrap gap-1",
												children: r.providers.map((e) => {
													let t = T.get(e), n = t?.displayName ?? e;
													return /* @__PURE__ */ R("span", {
														className: "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs text-muted-foreground",
														children: [
															t && /* @__PURE__ */ L(Je, {
																driverKind: t.driver,
																displayName: n,
																size: "compact"
															}),
															n,
															r.providers.length === 1 ? " only" : ""
														]
													}, e);
												})
											})
										]
									}),
									/* @__PURE__ */ R("div", {
										className: "pointer-events-none relative flex items-center justify-end gap-2 [&>*:not(svg)]:pointer-events-auto",
										children: [
											a && u && /* @__PURE__ */ R($e, { children: [/* @__PURE__ */ L(tt, { render: /* @__PURE__ */ L(P, {
												size: "icon-sm",
												"aria-label": `Reset ${r.name} to the environment default`,
												variant: "ghost",
												disabled: re,
												onClick: () => F(r.name, !Ut(u.disabledSkills, r.name)),
												children: /* @__PURE__ */ L(fo, { "aria-hidden": !0 })
											}) }), /* @__PURE__ */ L(et, { children: "Reset to environment default" })] }),
											/* @__PURE__ */ L(cx, {
												reach: i,
												providerName: O,
												label: r.name,
												checked: r.settingsEnabled,
												disabled: re,
												onChange: (e) => F(r.name, e)
											}),
											/* @__PURE__ */ L(qi, {
												"aria-hidden": !0,
												className: "size-4 text-muted-foreground"
											})
										]
									})
								]
							}, r.name);
						})]
					})]
				}, e.id);
			}) : /* @__PURE__ */ R("div", {
				className: "flex flex-wrap items-center gap-3 px-4 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ L("p", {
					className: "wrap-anywhere",
					children: M ? `No ${D ? O(D) + " " : ""}skills${A ? ` match “${A}”` : ""}.` : "No skills found."
				}), M && /* @__PURE__ */ L(P, {
					size: "sm",
					variant: "outline",
					onClick: () => {
						b(""), S("");
					},
					children: "Clear filters"
				})]
			}) : /* @__PURE__ */ L(Y0, { label: "Loading skills" })
		]
	}), t && /* @__PURE__ */ L($8, {
		name: t,
		choices: {
			skills: C,
			providers: f ?? [],
			open: n
		},
		environmentName: /* @__PURE__ */ R("div", {
			className: "flex min-w-0 items-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ L(kr, {
				kind: Sr(d),
				className: "size-4 shrink-0",
				"aria-hidden": !0
			}), /* @__PURE__ */ L("span", {
				className: "truncate",
				children: a
			})]
		}),
		onClose: e,
		actions: w && /* @__PURE__ */ R("label", {
			className: "flex min-w-0 items-center gap-2 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ L("span", {
				className: "max-w-48 truncate",
				children: i
			}), /* @__PURE__ */ L(cx, {
				reach: V8(w, f ?? []),
				providerName: O,
				label: `Enable ${t} · ${i}`,
				checked: w.settingsEnabled,
				disabled: re,
				onChange: (e) => F(t, e)
			})]
		}),
		children: (e, n) => w ? /* @__PURE__ */ L(tx, {
			raw: e,
			setRaw: n,
			skill: w,
			environmentId: r,
			root: s,
			initialProvider: D
		}, t) : /* @__PURE__ */ L(ex, { children: l.error ? /* @__PURE__ */ L("p", {
			role: "alert",
			children: l.error
		}) : l.isPending || !l.data ? /* @__PURE__ */ L(Y0, { label: "Loading skill" }) : /* @__PURE__ */ L("p", {
			role: "status",
			children: "This skill is unavailable in the selected environment or project."
		}) })
	})] });
}
var fx, px = G((() => {
	Pv(), X0(), d1(), ox(), J(), X8(), fx = new Intl.ListFormat("en", { type: "conjunction" });
}));
k0(), fb(), Pv(), X0(), d1(), xm();
var mx = o(() => Promise.resolve().then(() => (px(), sx)).then((e) => ({ default: e.SkillsPanel }))), hx = {
	Apps: "Apps",
	Accounts: "Accounts",
	Servers: "Workspace servers"
};
function gx({ onChange: e }) {
	let { workspace: t, session: n } = gm(), r = !!(t && n.id);
	return m(() => (e(r), () => {
		e(!1);
	}), [r, e]), null;
}
function _x({ children: e }) {
	let { workspace: t, session: n } = gm();
	return /* @__PURE__ */ L(jv, { children: e }, JSON.stringify([n.id, t?.publicId]));
}
function vx() {
	return /* @__PURE__ */ R("div", {
		className: "flex min-w-0 flex-wrap items-center gap-1.5 px-3 text-sm text-muted-foreground sm:px-4",
		children: [/* @__PURE__ */ L("span", {
			className: "shrink-0",
			children: "Applying settings for"
		}), /* @__PURE__ */ L(E0, {})]
	});
}
function yx({ panel: e, containerKey: t, onOpenAppsTab: r }) {
	let { workspace: i, session: a } = gm();
	if (!i || !a.id) return null;
	let o = hx[e];
	return /* @__PURE__ */ L(Ue, {
		showScope: !1,
		children: /* @__PURE__ */ L(_e, {
			resetKeys: [
				a.id,
				i.publicId,
				i.role,
				e
			],
			fallback: /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("p", {
				role: "alert",
				children: `Could not load ${o}. Reopen Settings to retry.`
			}), e === "Servers" ? /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
				className: "flex",
				children: /* @__PURE__ */ L(E0, {})
			}), /* @__PURE__ */ L(nb, {})] }) : null] }),
			children: /* @__PURE__ */ L(n, {
				fallback: /* @__PURE__ */ L(Y0, { label: `Loading ${o}` }),
				children: /* @__PURE__ */ L(O8, {
					workspace: i,
					active: e,
					onOpenAppsTab: r
				}, JSON.stringify([
					a.id,
					i.publicId,
					i.role,
					e
				]))
			})
		})
	}, t);
}
function bx({ Original: e, hasTabs: t, navigateTab: n }) {
	let { workspace: r, session: i } = gm();
	return !r || !i.id ? /* @__PURE__ */ L(e, { showScope: !t }) : /* @__PURE__ */ L(yx, {
		panel: "Servers",
		containerKey: "mcp",
		onOpenAppsTab: () => n(i1("Apps"))
	});
}
function xx({ hash: e }) {
	return /* @__PURE__ */ L(n, {
		fallback: /* @__PURE__ */ L(Ue, {
			showScope: !1,
			children: /* @__PURE__ */ L(Y0, { label: "Loading Skills" })
		}),
		children: /* @__PURE__ */ L(mx, { selected: o1(e) })
	});
}
function Sx({ navigateTab: e }) {
	return /* @__PURE__ */ L(yx, {
		panel: "Apps",
		containerKey: "Apps",
		onOpenAppsTab: () => e(i1("Apps"))
	});
}
function Cx({ navigateTab: e }) {
	return /* @__PURE__ */ L(yx, {
		panel: "Accounts",
		containerKey: "Accounts",
		onOpenAppsTab: () => e(i1("Apps"))
	});
}
xm(), L1(), w1();
function wx({ group: e }) {
	let { isAuthenticated: t, workspaces: n } = gm(), { status: r, rows: i, retryLoad: a, toggleGroupWorkspace: o } = G0(), [s, c] = _(null);
	if (!t || !n || n.length === 0 || !L0(e)) return null;
	if (r === "error") return /* @__PURE__ */ L(We, {
		title: "Fide workspaces",
		description: "Could not load project assignments.",
		control: /* @__PURE__ */ L(P, {
			size: "sm",
			variant: "outline",
			onClick: a,
			children: "Retry"
		})
	});
	let l = R0(e, i), u = r !== "ready" || s !== null, d = async (t, n) => {
		c(t);
		try {
			await o(e, t);
		} catch (e) {
			U.add(Le({
				type: "error",
				title: `Failed to update ${n}`,
				description: S1(e, "Could not update workspace project membership.")
			}));
		}
		c(null);
	};
	return /* @__PURE__ */ L(We, {
		title: "Fide workspaces",
		description: "Choose your personal workspace associations. This does not share files or threads.",
		control: /* @__PURE__ */ L("div", {
			className: "flex flex-wrap items-center gap-2",
			children: n.map((e) => {
				let t = l.has(e.publicId);
				return /* @__PURE__ */ R("label", {
					className: "inline-flex cursor-pointer items-center gap-2 rounded-md border border-border/80 bg-background px-2.5 py-1.5 text-sm transition-colors hover:bg-accent/60 has-disabled:cursor-default has-disabled:opacity-60",
					children: [
						/* @__PURE__ */ L(En, {
							checked: t,
							disabled: u,
							onCheckedChange: () => {
								d(e.publicId, e.name);
							}
						}),
						/* @__PURE__ */ L(P1, {
							seed: e.publicId,
							icon: e.icon,
							className: "size-4 shrink-0"
						}),
						/* @__PURE__ */ L("span", {
							className: "max-w-40 truncate",
							children: e.name
						})
					]
				}, e.publicId);
			})
		})
	});
}
l0(), xm();
function Tx({ Original: e }) {
	let { configured: t } = gm(), [n] = j0();
	return !n || !t && !(window.desktopBridge && window.location.protocol === "t3code:") ? /* @__PURE__ */ L(e, {}) : /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(o0, {}), t ? null : /* @__PURE__ */ L(e, {})] });
}
S0(), d1(), xm();
function Ex({ onRegister: e }) {
	let { isAuthenticated: t, workspaces: n } = gm(), { status: r, rows: i, toggleGroupWorkspace: a } = G0();
	return d(() => (e({
		getItems: (e) => {
			let a = V0({
				group: e,
				workspaces: n,
				rows: i,
				isAuthenticated: t && r === "ready"
			});
			return a ? [a] : [];
		},
		onSelect: (e, t) => {
			let n = H0(t);
			n && a(e, n, { notifyOnError: !0 });
		}
	}), () => {
		e(null);
	}), [
		t,
		n,
		r,
		i,
		a,
		e
	]), null;
}
function Dx({ open: e, initialPage: t, onClose: n, onReadyChange: r }) {
	let { configured: i } = gm();
	return m(() => (r(i), () => {
		r(!1);
	}), [i, r]), !i || !e ? null : /* @__PURE__ */ L(h0, {
		open: !0,
		initialPage: t,
		onClose: n
	});
}
var Ox = {
	id: "fide",
	SettingsPanel: N0,
	Runtime: () => /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("style", { children: ti }), /* @__PURE__ */ L(I8, {})] }),
	contribute: {
		sidebarFooter: [{
			id: "workspace-selector",
			value: M0
		}],
		projectSettings: [{
			id: "workspace-projects",
			value: wx
		}],
		projectMenu: [{
			id: "workspace-projects",
			value: Ex
		}],
		toolsWrapper: [{
			id: "tools-filters",
			value: _x
		}],
		toolsTabs: [
			{
				id: "skills",
				label: "Skills",
				hashSegment: "skills",
				group: "primary",
				matchesHash: (e) => e === "skills" || o1(e) !== null,
				Eligibility: gx,
				Component: xx
			},
			{
				id: "apps",
				label: "Apps",
				hashSegment: i1("Apps"),
				group: "plugin",
				Eligibility: gx,
				Header: vx,
				Component: Sx
			},
			{
				id: "accounts",
				label: "Accounts",
				hashSegment: i1("Accounts"),
				group: "plugin",
				Eligibility: gx,
				Header: vx,
				Component: Cx
			}
		]
	},
	replace: {
		settingsAccount: Tx,
		accountDialog: Dx,
		toolsMcpPanel: {
			Component: bx,
			hashSegments: ["servers"],
			matchesHash: (e) => c1(e) !== null,
			Eligibility: gx
		}
	}
};
// src/entry.ts
function kx() {
	return Ox;
}


return kx;
})(__host("react"),__host("react"),__host("~/components/ui/switch"),__host("~/components/ui/menu"),__host("~/localApi"),__host("~/plugins/DialogSidebar"),__host("@base-ui/react/menu"),__host("~/lib/clientErrorReporting"),__host("~/components/Icons"),__host("~/components/settings/RedactedSensitiveText"),__host("~/components/ui/button"),__host("react/jsx-runtime"),__host("@effect/atom-react"),__host("effect/reactivity/Atom"),__host("~/rpc/atomRegistry"),__host("~/cloud/publicConfig"),__host("~/components/T3Wordmark"),__host("@tanstack/react-router"),__host("~/components/RenderErrorBoundary"),__host("~/components/ui/dialog"),__host("~/components/ui/input"),__host("~/components/ProjectFavicon"),__host("~/components/ui/label"),__host("~/lib/utils"),__host("effect/Schema"),__host("effect/Cause"),__host("effect/Effect"),__host("effect/reactivity/AsyncResult"),__host("effect/ai/McpSchema"),__host("effect/Result"),__host("~/plugins/registry"),__host("~/hooks/useLocalStorage"),__host("~/components/ui/toast"),__host("~/hooks/useStableCallback"),__host("~/state/entities"),__host("@t3tools/contracts/environment"),__host("~/components/settings/settingsLayout"),__host("~/components/ui/badge"),__host("~/components/AppRouteModal"),__host("~/components/chat/ProviderInstanceIcon"),__host("~/plugins/ToolDetailDialog"),__host("~/components/ui/skeleton"),__host("~/hooks/useTheme"),__host("~/components/ui/tooltip"),__host("@t3tools/client-runtime/connection"),__host("@t3tools/client-runtime/rpc"),__host("@t3tools/contracts/baseSchemas"),__host("~/components/settings/SettingsScopeContext"),__host("~/components/settings/settingsScopeAxis"),__host("@t3tools/client-runtime/tools-settings"),__host("@t3tools/contracts/agentTools"),__host("@t3tools/contracts/auth"),__host("@t3tools/contracts/managedPolicy"),__host("@t3tools/contracts/settings"),__host("@t3tools/client-runtime/state/shared-settings"),__host("~/components/settings/FoldedSettingsSection"),__host("@t3tools/client-runtime/environment"),__host("@t3tools/client-runtime/state/server"),__host("@t3tools/shared/agentTools"),__host("gt-react"),__host("~/lib/sideChatPane"),__host("~/threadRoutes"),__host("~/state/managedPolicy"),__host("~/state/query"),__host("~/state/server"),__host("~/state/settingsWriter"),__host("~/state/session"),__host("~/state/use-atom-command"),__host("~/state/presentation"),__host("~/components/chat/McpSignInAction"),__host("~/components/chat/McpSignInDialog"),__host("effect/Schedule"),__host("effect/reactivity/AtomRegistry"),__host("~/components/McpServerIcon"),__host("~/components/ui/select"),__host("~/components/ui/shared-tooltip"),__host("~/components/ui/spinner"),__host("~/components/settings/McpServerDialog"),__host("~/components/settings/ToolsSettingsPanel"),__host("~/components/ui/checkbox"),__host("effect/Exit"),__host("~/components/ui/sidebar"),__host("effect/Match"),__host("effect/Option"),__host("@clerk/react"),__host("~/components/clerk/clerkLoadFailure"),__host("~/components/clerk/useT3ConnectAuthPrompt"),__host("~/components/clerk/T3ConnectAccountPages"),__host("~/components/ui/alert-dialog"),__host("~/components/ui/textarea"),__host("~/components/ui/refresh-icon"),__host("effect/ai/McpClient"),__host("effect/ai/McpProtocol"),__host("effect/http/FetchHttpClient"),__host("effect/http/HttpClient"),__host("~/components/chat/markdownRenderer"),__host("~/plugins/SourceFileBrowser"),__host("@t3tools/shared/markdownFrontmatter"),__host("~/components/ui/toggle-group"),__host("~/components/ui/combobox"),__host("~/components/WorkspaceBreadcrumb"),__host("~/state/environments"),__host("~/composerDraftStore"),__host("~/hooks/useHandleNewThread"),__host("@base-ui/react/tabs"),__host("~/plugins/SourceFileHeader"),__host("~/hooks/useSettings"),__host("@t3tools/contracts/server"),__host("~/components/settings/SettingsScopeSentence"),__host("@t3tools/shared/path"),__host("~/components/EnvironmentMachineIcon"),__host("~/state/environmentAtomList"),__host("~/components/mcp/mcpApps"),__host("~/components/RelativeTime"),__host("~/components/mcp/logos/claude.png"),__host("~/components/mcp/logos/muse.png"),__host("@base-ui/react/radio"),__host("~/components/ui/radio-group"),__host("@t3tools/client-runtime/providerSkills"),__host("~/components/files/fileSaveSessions"),__host("~/components/files/projectFilesQueryState"),__host("~/components/chat/useProviderWorkspaceSnapshotRefresh"),__host("~/editorPreferences"),__host("~/components/ui/input-group"),__host("~/components/settings/SettingsGroup"));
export default function activate(context) { return __t3PluginFactory(context); }
/*!
MIT License

Copyright (c) 2026 T3 Tools Inc.
Copyright (c) 2026 Fide Holdings, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

MIT License

Copyright (c) 2026 Rhys Sullivan
Copyright (c) 2026 Fide Holdings, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

# Licenses

The app bundles dependencies which contain the following licenses:

## @better-auth/core - 1.7.32 (MIT)

The MIT License (MIT)
Copyright (c) 2024 - present, Bereket Engida

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the “Software”), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
DEALINGS IN THE SOFTWARE.

## @better-fetch/fetch - 1.3.3 (MIT)

MIT License

Copyright (c) Bereket Engida

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## @noble/hashes - 1.8.0 (MIT)

The MIT License (MIT)

Copyright (c) 2022 Paul Miller (https://paulmillr.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the “Software”), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

## better-auth - 1.7.32 (MIT)

The MIT License (MIT)
Copyright (c) 2024 - present, Bereket Engida

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the “Software”), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
DEALINGS IN THE SOFTWARE.

## better-call - 1.4.6 (MIT)

MIT License

Copyright (c) 2025 Bereket Engida

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## convex - 1.52.0 (Apache-2.0)

Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2026 Convex, Inc.

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

## defu - 6.1.7 (MIT)

MIT License

Copyright (c) Pooya Parsa <pooya@pi0.io>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## lucide-react - 0.564.0 (ISC)

ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2026 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2026.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The MIT License (MIT) (for portions derived from Feather)

Copyright (c) 2013-2026 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## nanostores - 1.5.5 (MIT)

The MIT License (MIT)

Copyright 2020 Andrey Sitnik <andrey@sitnik.es>

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
