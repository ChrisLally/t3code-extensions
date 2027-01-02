// @t3-plugin-imports {"@dnd-kit/core":["DndContext","PointerSensor","closestCenter","useSensor","useSensors"],"@dnd-kit/modifiers":["restrictToHorizontalAxis"],"@dnd-kit/sortable":["SortableContext","horizontalListSortingStrategy","useSortable"],"@dnd-kit/utilities":["CSS"],"@tanstack/react-router":["useNavigate"],"effect/Cause":["squash"],"effect/Effect":["runPromiseExit","timeout"],"effect/Schema":["Array","String","Struct"],"effect/reactivity/AtomRegistry":["getResult"],"react":["Suspense","createElement","forwardRef","useEffect","useMemo","useRef","useState"],"react/jsx-runtime":["Fragment","jsx","jsxs"],"~/components/AppRouteModal":["AppRouteModalClose"],"~/components/EnvironmentMachineIcon":["EnvironmentMachineIcon"],"~/components/Icons":["GitHubIcon"],"~/components/ProjectFavicon":["ProjectIconGlyph"],"~/components/WorkspaceBreadcrumb":["WorkspaceBreadcrumb","WorkspaceBreadcrumbItem","WorkspaceBreadcrumbSeparator","WorkspaceBreadcrumbText"],"~/components/diffs/StyledDiffCodeView":["StyledDiffCodeView"],"~/components/files/fileSurfaceChrome":["FileSurfaceAction"],"~/components/files/projectFilesQueryState":["getProjectFileQueryAtom","useProjectEntriesQuery"],"~/components/settings/SettingsGroup":["SettingsGroup"],"~/components/settings/settingsLayout":["SettingResetButton","SettingsRow","SettingsSection"],"~/components/ui/alert-dialog":["AlertDialog","AlertDialogClose","AlertDialogDescription","AlertDialogFooter","AlertDialogHeader","AlertDialogPopup","AlertDialogTitle"],"~/components/ui/badge":["Badge"],"~/components/ui/button":["Button","InlineButton"],"~/components/ui/checkbox":["Checkbox"],"~/components/ui/collapsible":["Collapsible","CollapsiblePanel","CollapsibleTrigger"],"~/components/ui/command":["Command","CommandDialog","CommandDialogPopup","CommandDialogTrigger","CommandFooter","CommandInput","CommandItem","CommandList","CommandListHeading","CommandPanel"],"~/components/ui/dialog":["Dialog","DialogDescription","DialogHeader","DialogPanel","DialogPopup","DialogTitle","DialogTrigger"],"~/components/ui/input":["Input"],"~/components/ui/input-group":["InputGroup","InputGroupAddon","InputGroupInput"],"~/components/ui/menu":["Menu","MenuCheckboxItem","MenuGroup","MenuGroupLabel","MenuItem","MenuPopup","MenuRadioGroup","MenuRadioItem","MenuRadioItemIndicator","MenuSeparator","MenuSub","MenuSubPopup","MenuSubTrigger","MenuTrigger"],"~/components/ui/portal-container":["usePortalContainer"],"~/components/ui/select":["Select","SelectItem","SelectPopup","SelectTrigger","SelectValue"],"~/components/ui/shared-tooltip":["SharedTooltipTrigger"],"~/components/ui/sidebar":["SidebarMenuButton","SidebarMenuItem"],"~/components/ui/spinner":["Spinner"],"~/components/ui/switch":["Switch"],"~/components/ui/table":["Table","TableBody","TableCell","TableHead","TableHeader","TableRow"],"~/components/ui/toast":["toastManager"],"~/components/ui/toggle-group":["ToggleGroup","ToggleGroupItem"],"~/components/ui/tooltip":["Tooltip","TooltipPopup","TooltipTrigger"],"~/hooks/useLocalStorage":["useLocalStorage"],"~/hooks/useSettings":["useClientSettings"],"~/hooks/useTheme":["useTheme"],"~/lib/diffRendering":["useDiffThemeName"],"~/lib/syntaxHighlighting":["PREFERRED_HIGHLIGHTER"],"~/lib/utils":["cn"],"~/plugins/AgentTaskDialog":["AgentTaskDialog"],"~/plugins/DialogSidebar":["DialogNavItem","DialogSidebar"],"~/plugins/PluginBoundary":["PluginBoundary"],"~/plugins/PluginDevelopment":["useDevelopmentControls","useDevelopmentReview"],"~/plugins/PluginViewIcon":["PluginViewIcon"],"~/plugins/SourceFileBrowser":["SourceFileBrowser","SourceMarkdown","SourcePreview"],"~/plugins/SourceFileHeader":["SourceEditorPicker","useSourceEditorPickerConfig"],"~/plugins/ToolDetailDialog":["ToolDetailPopup"],"~/plugins/appearance":["appearanceToggles","useAppearancePreferences"],"~/plugins/automaticUpdates":["checkInstalledUpdate","checkPluginUpdates","checkedUpdate","recheckPluginUpdates","useAutomaticChecks","useAvailableUpdates","useIncludeManager","usePluginUpdatesOff"],"~/plugins/catalog":["catalogSearchText","describeUses","formatSourceUrlLabel","listUses","pluginDisplayName","pluginSourceWebUrl"],"~/plugins/checkout":["verifyCheckout"],"~/plugins/developmentSources":["findDevelopmentSources"],"~/plugins/environmentSource":["discoverEnvironmentPlugins","environmentSource","pluginHome"],"~/plugins/inspectablePackage":["preparedToPackage"],"~/plugins/installSource":["clientEditSource","discoverCatalog","environmentDirectory","folderSource","githubSource","inspectSource","ownerChange","readCatalogLogo"],"~/plugins/managerDiff":["prepareDiff"],"~/plugins/managerHost":["ApproveDevelopment","ApproveEnable","ApproveInstall","IncludeInUpdates","isAbsolutePath","pluginCompatibilityError","pluginIconUrl","pluginManagement","runningPlugin","useLocalEnvironmentId","usePluginState","usePlugins"],"~/plugins/savedSources":["acceptTransfer","address","changeLibraries","defaultCatalog","defaultLibrary","followsLatest","libraryId","loadLibrary","openGithubLink","readLibraries","resetLibraries","samePluginOrigin","setDefaultCatalog"],"~/plugins/threadDetails":["setThreadDetail","useThreadDetailChoices"],"~/plugins/usePluginSourceLocation":["usePluginFolderLocation","usePluginSourceLocation"],"~/plugins/viewIcons":["IconPickerDialog","readIconImage","saveViewIconChoice","useViewIconChoice"],"~/plugins/views":["pluginViews","surfacePluginId","updateViewChoice","useSidebarActions","useViewChoices","viewOptions"],"~/rpc/atomRegistry":["appAtomRegistry"],"~/state/entities":["readProjects"],"~/state/environments":["useConnectedEnvironmentIds","useEnvironment","useEnvironmentConnected","useEnvironmentConnectedWithConfig","useEnvironmentLabel","useEnvironmentMachine"],"~/state/filesystem":["filesystemEnvironment","useFilesystemReadAccess"],"~/state/query":["useEnvironmentQuery"]}
export default function activate({ modules }) {
	const { prepareDiff } = modules["~/plugins/managerDiff"];
	const { Suspense, createElement, forwardRef, useEffect, useMemo, useRef, useState } = modules["react"];
	const { StyledDiffCodeView } = modules["~/components/diffs/StyledDiffCodeView"];
	const { FileSurfaceAction } = modules["~/components/files/fileSurfaceChrome"];
	const { Badge } = modules["~/components/ui/badge"];
	const { ToggleGroup, ToggleGroupItem } = modules["~/components/ui/toggle-group"];
	const { useClientSettings } = modules["~/hooks/useSettings"];
	const { useTheme } = modules["~/hooks/useTheme"];
	const { useDiffThemeName } = modules["~/lib/diffRendering"];
	const { PREFERRED_HIGHLIGHTER } = modules["~/lib/syntaxHighlighting"];
	const { Fragment, jsx, jsxs } = modules["react/jsx-runtime"];
	const { ApproveDevelopment, ApproveEnable, ApproveInstall, IncludeInUpdates, isAbsolutePath, pluginCompatibilityError, pluginIconUrl, pluginManagement, runningPlugin, useLocalEnvironmentId, usePluginState, usePlugins } = modules["~/plugins/managerHost"];
	const { IconPickerDialog, readIconImage, saveViewIconChoice, useViewIconChoice } = modules["~/plugins/viewIcons"];
	const { pluginViews, surfacePluginId, updateViewChoice, useSidebarActions, useViewChoices, viewOptions } = modules["~/plugins/views"];
	const { ProjectIconGlyph } = modules["~/components/ProjectFavicon"];
	const { PluginBoundary } = modules["~/plugins/PluginBoundary"];
	const { PluginViewIcon } = modules["~/plugins/PluginViewIcon"];
	const { cn } = modules["~/lib/utils"];
	const { Dialog, DialogDescription, DialogHeader, DialogPanel, DialogPopup, DialogTitle, DialogTrigger } = modules["~/components/ui/dialog"];
	const { SettingResetButton, SettingsRow, SettingsSection } = modules["~/components/settings/settingsLayout"];
	const { AlertDialog, AlertDialogClose, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogPopup, AlertDialogTitle } = modules["~/components/ui/alert-dialog"];
	const { Button, InlineButton } = modules["~/components/ui/button"];
	const { Switch } = modules["~/components/ui/switch"];
	const { toastManager } = modules["~/components/ui/toast"];
	const { checkInstalledUpdate, checkPluginUpdates, checkedUpdate, recheckPluginUpdates, useAutomaticChecks, useAvailableUpdates, useIncludeManager, usePluginUpdatesOff } = modules["~/plugins/automaticUpdates"];
	const { catalogSearchText, describeUses, formatSourceUrlLabel, listUses, pluginDisplayName, pluginSourceWebUrl } = modules["~/plugins/catalog"];
	const { useDevelopmentControls, useDevelopmentReview } = modules["~/plugins/PluginDevelopment"];
	const { useConnectedEnvironmentIds, useEnvironment, useEnvironmentConnected, useEnvironmentConnectedWithConfig, useEnvironmentLabel, useEnvironmentMachine } = modules["~/state/environments"];
	const { AppRouteModalClose } = modules["~/components/AppRouteModal"];
	const { Input } = modules["~/components/ui/input"];
	const { Spinner } = modules["~/components/ui/spinner"];
	const { WorkspaceBreadcrumb, WorkspaceBreadcrumbItem, WorkspaceBreadcrumbSeparator, WorkspaceBreadcrumbText } = modules["~/components/WorkspaceBreadcrumb"];
	const { DialogNavItem, DialogSidebar } = modules["~/plugins/DialogSidebar"];
	const { discoverEnvironmentPlugins, environmentSource, pluginHome } = modules["~/plugins/environmentSource"];
	const { clientEditSource, discoverCatalog, environmentDirectory, folderSource, githubSource, inspectSource, ownerChange, readCatalogLogo } = modules["~/plugins/installSource"];
	const { acceptTransfer, address, changeLibraries, defaultCatalog, defaultLibrary, followsLatest, libraryId, loadLibrary, openGithubLink, readLibraries, resetLibraries, samePluginOrigin, setDefaultCatalog } = modules["~/plugins/savedSources"];
	const { ToolDetailPopup } = modules["~/plugins/ToolDetailDialog"];
	const { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } = modules["~/components/ui/select"];
	const { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } = modules["~/components/ui/table"];
	const { Checkbox } = modules["~/components/ui/checkbox"];
	const { Command, CommandDialog, CommandDialogPopup, CommandDialogTrigger, CommandFooter, CommandInput, CommandItem, CommandList, CommandListHeading, CommandPanel } = modules["~/components/ui/command"];
	const { filesystemEnvironment, useFilesystemReadAccess } = modules["~/state/filesystem"];
	const { useEnvironmentQuery } = modules["~/state/query"];
	const { InputGroup, InputGroupAddon, InputGroupInput } = modules["~/components/ui/input-group"];
	const { SharedTooltipTrigger } = modules["~/components/ui/shared-tooltip"];
	const { EnvironmentMachineIcon } = modules["~/components/EnvironmentMachineIcon"];
	const { preparedToPackage } = modules["~/plugins/inspectablePackage"];
	const { usePluginFolderLocation, usePluginSourceLocation } = modules["~/plugins/usePluginSourceLocation"];
	const { SourceFileBrowser, SourceMarkdown, SourcePreview } = modules["~/plugins/SourceFileBrowser"];
	const { SourceEditorPicker, useSourceEditorPickerConfig } = modules["~/plugins/SourceFileHeader"];
	const { AgentTaskDialog } = modules["~/plugins/AgentTaskDialog"];
	const { verifyCheckout } = modules["~/plugins/checkout"];
	const { findDevelopmentSources } = modules["~/plugins/developmentSources"];
	const { readProjects } = modules["~/state/entities"];
	const { getProjectFileQueryAtom, useProjectEntriesQuery } = modules["~/components/files/projectFilesQueryState"];
	const { squash } = modules["effect/Cause"];
	const { runPromiseExit, timeout } = modules["effect/Effect"];
	const { getResult } = modules["effect/reactivity/AtomRegistry"];
	const { appAtomRegistry } = modules["~/rpc/atomRegistry"];
	const { Menu, MenuCheckboxItem, MenuGroup, MenuGroupLabel, MenuItem, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuRadioItemIndicator, MenuSeparator, MenuSub, MenuSubPopup, MenuSubTrigger, MenuTrigger } = modules["~/components/ui/menu"];
	const { GitHubIcon } = modules["~/components/Icons"];
	const { SettingsGroup } = modules["~/components/settings/SettingsGroup"];
	const { Collapsible, CollapsiblePanel, CollapsibleTrigger } = modules["~/components/ui/collapsible"];
	const { Array: Array$1, String: String$1, Struct } = modules["effect/Schema"];
	const { useLocalStorage } = modules["~/hooks/useLocalStorage"];
	const { appearanceToggles, useAppearancePreferences } = modules["~/plugins/appearance"];
	const { setThreadDetail, useThreadDetailChoices } = modules["~/plugins/threadDetails"];
	const { Tooltip, TooltipPopup, TooltipTrigger } = modules["~/components/ui/tooltip"];
	const { useNavigate } = modules["@tanstack/react-router"];
	const { DndContext, PointerSensor, closestCenter, useSensor, useSensors } = modules["@dnd-kit/core"];
	const { restrictToHorizontalAxis } = modules["@dnd-kit/modifiers"];
	const { SortableContext, horizontalListSortingStrategy, useSortable } = modules["@dnd-kit/sortable"];
	const { CSS } = modules["@dnd-kit/utilities"];
	const { usePortalContainer } = modules["~/components/ui/portal-container"];
	const { SidebarMenuButton, SidebarMenuItem } = modules["~/components/ui/sidebar"];
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var mergeClasses = (...classes) => classes.filter((className, index, array) => {
		return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
	}).join(" ").trim();
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var toPascalCase = (string) => {
		const camelCase = toCamelCase(string);
		return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
	};
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/defaultAttributes.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var defaultAttributes = {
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
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var hasA11yProp = (props) => {
		for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
		return false;
	};
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/Icon.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Icon = forwardRef(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => createElement("svg", {
		ref,
		...defaultAttributes,
		width: size,
		height: size,
		stroke: color,
		strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
		className: mergeClasses("lucide", className),
		...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
		...rest
	}, [...iconNode.map(([tag, attrs]) => createElement(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
	// ../../node_modules/.pnpm/lucide-react@0.564.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.js
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var createLucideIcon = (iconName, iconNode) => {
		const Component = forwardRef(({ className, ...props }, ref) => createElement(Icon, {
			ref,
			iconNode,
			className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
			...props
		}));
		Component.displayName = toPascalCase(iconName);
		return Component;
	};
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var AppWindow = createLucideIcon("app-window", [
		["rect", {
			x: "2",
			y: "4",
			width: "20",
			height: "16",
			rx: "2",
			key: "izxlao"
		}],
		["path", {
			d: "M10 4v4",
			key: "pp8u80"
		}],
		["path", {
			d: "M2 8h20",
			key: "d11cs7"
		}],
		["path", {
			d: "M6 4v4",
			key: "1svtjw"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ArrowLeftRight = createLucideIcon("arrow-left-right", [
		["path", {
			d: "M8 3 4 7l4 4",
			key: "9rb6wj"
		}],
		["path", {
			d: "M4 7h16",
			key: "6tx8e3"
		}],
		["path", {
			d: "m16 21 4-4-4-4",
			key: "siv7j2"
		}],
		["path", {
			d: "M20 17H4",
			key: "h6l3hr"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ArrowUp = createLucideIcon("arrow-up", [["path", {
		d: "m5 12 7-7 7 7",
		key: "hav0vg"
	}], ["path", {
		d: "M12 19V5",
		key: "x0mq9r"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Blocks = createLucideIcon("blocks", [["path", {
		d: "M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2",
		key: "1ah6g2"
	}], ["rect", {
		x: "14",
		y: "2",
		width: "8",
		height: "8",
		rx: "1",
		key: "88lufb"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ChevronLeft = createLucideIcon("chevron-left", [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ChevronRight = createLucideIcon("chevron-right", [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Code = createLucideIcon("code", [["path", {
		d: "m16 18 6-6-6-6",
		key: "eg8j8"
	}], ["path", {
		d: "m8 6-6 6 6 6",
		key: "ppft3o"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Columns3 = createLucideIcon("columns-3", [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			key: "afitv7"
		}],
		["path", {
			d: "M9 3v18",
			key: "fh3hqa"
		}],
		["path", {
			d: "M15 3v18",
			key: "14nvp0"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Ellipsis = createLucideIcon("ellipsis", [
		["circle", {
			cx: "12",
			cy: "12",
			r: "1",
			key: "41hilf"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1",
			key: "1wjl8i"
		}],
		["circle", {
			cx: "5",
			cy: "12",
			r: "1",
			key: "1pcz8c"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ExternalLink = createLucideIcon("external-link", [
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
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Expand = createLucideIcon("expand", [
		["path", {
			d: "m15 15 6 6",
			key: "1s409w"
		}],
		["path", {
			d: "m15 9 6-6",
			key: "ko1vev"
		}],
		["path", {
			d: "M21 16v5h-5",
			key: "1ck2sf"
		}],
		["path", {
			d: "M21 8V3h-5",
			key: "1qoq8a"
		}],
		["path", {
			d: "M3 16v5h5",
			key: "1t08am"
		}],
		["path", {
			d: "m3 21 6-6",
			key: "wwnumi"
		}],
		["path", {
			d: "M3 8V3h5",
			key: "1ln10m"
		}],
		["path", {
			d: "M9 9 3 3",
			key: "v551iv"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var EyeOff = createLucideIcon("eye-off", [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
			key: "ct8e1f"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var FolderOpen = createLucideIcon("folder-open", [["path", {
		d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
		key: "usdka0"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Folder = createLucideIcon("folder", [["path", {
		d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
		key: "1kt360"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var GitBranch = createLucideIcon("git-branch", [
		["path", {
			d: "M15 6a9 9 0 0 0-9 9V3",
			key: "1cii5b"
		}],
		["circle", {
			cx: "18",
			cy: "6",
			r: "3",
			key: "1h7g24"
		}],
		["circle", {
			cx: "6",
			cy: "18",
			r: "3",
			key: "fqmcym"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var GripVertical = createLucideIcon("grip-vertical", [
		["circle", {
			cx: "9",
			cy: "12",
			r: "1",
			key: "1vctgf"
		}],
		["circle", {
			cx: "9",
			cy: "5",
			r: "1",
			key: "hp0tcf"
		}],
		["circle", {
			cx: "9",
			cy: "19",
			r: "1",
			key: "fkjjf6"
		}],
		["circle", {
			cx: "15",
			cy: "12",
			r: "1",
			key: "1tmaij"
		}],
		["circle", {
			cx: "15",
			cy: "5",
			r: "1",
			key: "19l28e"
		}],
		["circle", {
			cx: "15",
			cy: "19",
			r: "1",
			key: "f4zoj3"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ImageUp = createLucideIcon("image-up", [
		["path", {
			d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",
			key: "9csbqa"
		}],
		["path", {
			d: "m14 19.5 3-3 3 3",
			key: "9vmjn0"
		}],
		["path", {
			d: "M17 22v-5.5",
			key: "1aa6fl"
		}],
		["circle", {
			cx: "9",
			cy: "9",
			r: "2",
			key: "af1f0g"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Image = createLucideIcon("image", [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			ry: "2",
			key: "1m3agn"
		}],
		["circle", {
			cx: "9",
			cy: "9",
			r: "2",
			key: "af1f0g"
		}],
		["path", {
			d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
			key: "1xmnt7"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var LayoutGrid = createLucideIcon("layout-grid", [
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
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var ListChecks = createLucideIcon("list-checks", [
		["path", {
			d: "M13 5h8",
			key: "a7qcls"
		}],
		["path", {
			d: "M13 12h8",
			key: "h98zly"
		}],
		["path", {
			d: "M13 19h8",
			key: "c3s6r1"
		}],
		["path", {
			d: "m3 17 2 2 4-4",
			key: "1jhpwq"
		}],
		["path", {
			d: "m3 7 2 2 4-4",
			key: "1obspn"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Moon = createLucideIcon("moon", [["path", {
		d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
		key: "kfwtm"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var MousePointerClick = createLucideIcon("mouse-pointer-click", [
		["path", {
			d: "M14 4.1 12 6",
			key: "ita8i4"
		}],
		["path", {
			d: "m5.1 8-2.9-.8",
			key: "1go3kf"
		}],
		["path", {
			d: "m6 12-1.9 2",
			key: "mnht97"
		}],
		["path", {
			d: "M7.2 2.2 8 5.1",
			key: "1cfko1"
		}],
		["path", {
			d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
			key: "s0h3yz"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var PanelRight = createLucideIcon("panel-right", [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}], ["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Pencil = createLucideIcon("pencil", [["path", {
		d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "1a8usu"
	}], ["path", {
		d: "m15 5 4 4",
		key: "1mk7zo"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Plus = createLucideIcon("plus", [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var RefreshCw = createLucideIcon("refresh-cw", [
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
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}], ["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Search = createLucideIcon("search", [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Server = createLucideIcon("server", [
		["rect", {
			width: "20",
			height: "8",
			x: "2",
			y: "2",
			rx: "2",
			ry: "2",
			key: "ngkwjq"
		}],
		["rect", {
			width: "20",
			height: "8",
			x: "2",
			y: "14",
			rx: "2",
			ry: "2",
			key: "iecqi9"
		}],
		["line", {
			x1: "6",
			x2: "6.01",
			y1: "6",
			y2: "6",
			key: "16zg32"
		}],
		["line", {
			x1: "6",
			x2: "6.01",
			y1: "18",
			y2: "18",
			key: "nzw8ys"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Settings = createLucideIcon("settings", [["path", {
		d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
		key: "1i5ecw"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Smile = createLucideIcon("smile", [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M8 14s1.5 2 4 2 4-2 4-2",
			key: "1y1vjs"
		}],
		["line", {
			x1: "9",
			x2: "9.01",
			y1: "9",
			y2: "9",
			key: "yxxnd0"
		}],
		["line", {
			x1: "15",
			x2: "15.01",
			y1: "9",
			y2: "9",
			key: "1p4y9e"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Store = createLucideIcon("store", [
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
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Sun = createLucideIcon("sun", [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4",
			key: "4exip2"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "m17.66 17.66 1.41 1.41",
			key: "ptbguv"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m6.34 17.66-1.41 1.41",
			key: "1m8zz5"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var TextWrap = createLucideIcon("text-wrap", [
		["path", {
			d: "m16 16-3 3 3 3",
			key: "117b85"
		}],
		["path", {
			d: "M3 12h14.5a1 1 0 0 1 0 7H13",
			key: "18xa6z"
		}],
		["path", {
			d: "M3 19h6",
			key: "1ygdsz"
		}],
		["path", {
			d: "M3 5h18",
			key: "1u36vt"
		}]
	]);
	/**
	* @license lucide-react v0.564.0 - ISC
	*
	* This source code is licensed under the ISC license.
	* See the LICENSE file in the root directory of this source tree.
	*/
	var Trash2 = createLucideIcon("trash-2", [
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
	]);
	// src/updates/PluginDiffView.tsx
	function PluginDiffView({ current, currentFormat, next }) {
		const { resolvedTheme } = useTheme();
		const theme = useDiffThemeName(resolvedTheme);
		const defaultWrap = useClientSettings((settings) => settings.wordWrap);
		const [wordWrap, setWordWrap] = useState(defaultWrap);
		const [diffStyle, setDiffStyle] = useState("unified");
		const { changed, imagesChanged } = prepareDiff(current, next, currentFormat);
		return /* @__PURE__ */ jsxs("div", {
			className: "flex min-h-0 flex-1 flex-col gap-2.5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex shrink-0 flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ jsx("span", { children: changed.length === 1 ? "1 file changed" : `${changed.length} files changed` }), imagesChanged && /* @__PURE__ */ jsxs(Badge, {
						size: "sm",
						variant: "outline",
						children: [/* @__PURE__ */ jsx(Image, {
							className: "size-3",
							"aria-hidden": true
						}), "Images updated"]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex shrink-0 items-center gap-1.5",
					children: [/* @__PURE__ */ jsxs(ToggleGroup, {
						"aria-label": "Diff layout",
						size: "sm",
						value: [diffStyle],
						onValueChange: ([value]) => {
							if (value === "unified" || value === "split") setDiffStyle(value);
						},
						children: [/* @__PURE__ */ jsx(ToggleGroupItem, {
							value: "unified",
							children: "Unified"
						}), /* @__PURE__ */ jsx(ToggleGroupItem, {
							value: "split",
							children: "Split"
						})]
					}), /* @__PURE__ */ jsx(FileSurfaceAction, {
						label: wordWrap ? "Disable word wrap" : "Enable word wrap",
						pressed: wordWrap,
						onPress: () => setWordWrap((value) => !value),
						children: /* @__PURE__ */ jsx(TextWrap, { className: "size-3.5" })
					})]
				})]
			}), changed.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground",
				children: imagesChanged ? "Only images changed. Switch to Preview to inspect the updated images." : "No text file changes detected."
			}) : /* @__PURE__ */ jsx("div", {
				className: "flex min-h-80 flex-1 flex-col overflow-hidden rounded-lg border",
				children: /* @__PURE__ */ jsx(StyledDiffCodeView, {
					className: "min-h-0 flex-1 overflow-auto",
					items: changed,
					options: {
						theme,
						themeType: resolvedTheme,
						diffStyle,
						overflow: wordWrap ? "wrap" : "scroll",
						preferredHighlighter: PREFERRED_HIGHLIGHTER
					}
				})
			})]
		});
	}
	// src/shared/ChosenIcon.tsx
	/** Empty while the plugin is off. */
	function usePluginViews(pluginId) {
		const plugin = usePlugins().find((item) => item.id === pluginId);
		return plugin ? pluginViews(plugin) : [];
	}
	/** Shows `fallback` without a choice, or when the chosen view is gone. */
	function ChosenIcon({ pluginId, choice, className, fallback }) {
		const views = usePluginViews(pluginId);
		if (!choice || choice.kind === "logo") return fallback;
		if (choice.kind === "image") return /* @__PURE__ */ jsx(PluginViewIcon, {
			icon: { src: choice.src },
			className
		});
		if (choice.kind !== "view") return /* @__PURE__ */ jsx(ProjectIconGlyph, {
			icon: choice,
			className
		});
		const icon = views.find((view) => view.id === choice.view)?.icon;
		return icon ? /* @__PURE__ */ jsx(PluginBoundary, {
			pluginId,
			part: "View icon",
			resetKeys: [icon],
			fallback,
			children: /* @__PURE__ */ jsx(PluginViewIcon, {
				icon,
				className
			})
		}) : fallback;
	}
	/** The logo picked on this device, or the author's in `children`. */
	function InstalledLogo({ id, className = "size-5 shrink-0", children }) {
		const { catalog } = usePluginState();
		const choice = useViewIconChoice(catalog?.installation, id);
		return /* @__PURE__ */ jsx(ChosenIcon, {
			pluginId: id,
			choice,
			className,
			fallback: children
		});
	}
	// src/shared/PluginLogo.tsx
	function maskColor(background) {
		if (!background) return "currentColor";
		const linear = (offset) => {
			const c = Number.parseInt(background.slice(offset, offset + 2), 16) / 255;
			return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
		};
		return .2126 * linear(1) + .7152 * linear(3) + .0722 * linear(5) > .179 ? "black" : "white";
	}
	function PluginLogo(props) {
		const { resolvedTheme } = useTheme();
		const [failed, setFailed] = useState();
		const large = "pkg" in props;
		const icon = "card" in props ? props.card?.icon : large ? props.item.icon : props.row.icon;
		const options = typeof icon === "object" ? icon : void 0;
		const background = typeof options?.background === "object" ? options.background[resolvedTheme] : options?.background;
		const src = "card" in props ? resolvedTheme === "dark" ? props.card?.darkSrc ?? props.card?.src : props.card?.src : large ? (resolvedTheme === "dark" && options && "dark" in options ? props.pkg?.darkIcon : props.pkg?.icon)?.dataUrl : pluginIconUrl(props.row, resolvedTheme);
		const visible = src && src !== failed;
		const mask = options && "mask" in options;
		return /* @__PURE__ */ jsx("span", {
			"aria-hidden": true,
			className: cn("inline-flex shrink-0 items-center justify-center overflow-hidden", large ? "size-14 rounded-xl" : "size-5 rounded", "row" in props && props.className, !visible && large && "border bg-muted/40", visible && background && (large ? "p-2" : "row" in props && props.className?.includes("size-3") ? "p-px" : "p-0.5")),
			style: { backgroundColor: visible ? background : void 0 },
			children: visible ? /* @__PURE__ */ jsx("span", {
				className: "size-full",
				style: mask ? {
					mask: `url("${src}") center / contain no-repeat`,
					backgroundColor: maskColor(background)
				} : void 0,
				children: /* @__PURE__ */ jsx("img", {
					alt: "",
					className: cn("size-full object-contain", mask && "opacity-0"),
					src,
					onError: () => setFailed(src)
				})
			}) : /* @__PURE__ */ jsx(Blocks, { className: cn("text-muted-foreground", large ? "size-6" : "row" in props && props.className ? "size-full" : "size-4") })
		});
	}
	// src/views/ViewIcon.tsx
	function ViewIcon(props) {
		const { catalog } = usePluginState();
		return /* @__PURE__ */ jsx(ViewIconArtwork, {
			...props,
			choice: useViewIconChoice(catalog?.installation, props.id)
		});
	}
	/** In order: the choice, the author's icon for this view, then the plugin's logo. */
	function ViewIconArtwork({ id, className = "size-4", choice }) {
		const pluginId = surfacePluginId(id);
		const row = usePluginState().rows.find((item) => item.id === pluginId);
		const logo = /* @__PURE__ */ jsx(InstalledLogo, {
			id: pluginId,
			className,
			children: row ? /* @__PURE__ */ jsx(PluginLogo, {
				row,
				className
			}) : /* @__PURE__ */ jsx(Blocks, { className })
		});
		if (choice?.kind === "logo") return logo;
		const shared = {
			pluginId,
			className
		};
		return /* @__PURE__ */ jsx(ChosenIcon, {
			...shared,
			choice,
			fallback: /* @__PURE__ */ jsx(ChosenIcon, {
				...shared,
				choice: {
					kind: "view",
					view: id.split("/")[1]
				},
				fallback: logo
			})
		});
	}
	// src/views/ViewDialog.tsx
	function ViewDialog({ title, html, close, children }) {
		return /* @__PURE__ */ jsx(Dialog, {
			open: true,
			onOpenChange: (open) => !open && close(),
			children: /* @__PURE__ */ jsxs(DialogPopup, {
				className: html ? "w-[90vw] sm:max-w-4xl" : void 0,
				children: [/* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: title }) }), /* @__PURE__ */ jsx(DialogPanel, {
					className: html ? "flex h-[70dvh] min-h-0 flex-col" : "flex min-h-0 flex-col",
					children
				})]
			})
		});
	}
	// src/settings/CatalogSelect.tsx
	function CatalogSelect({ label, libraries, value, onChange }) {
		const options = [{
			value: "",
			label: "All catalogs"
		}, ...libraries.filter((item) => !item.hidden).map((item) => ({
			value: libraryId(item),
			label: item.name
		}))];
		return /* @__PURE__ */ jsxs(Select, {
			items: options,
			value,
			onValueChange: (next) => onChange(next ?? ""),
			children: [/* @__PURE__ */ jsx(SelectTrigger, {
				"aria-label": label,
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ jsx(SelectValue, {})
			}), /* @__PURE__ */ jsx(SelectPopup, { children: options.map(({ value, label }) => /* @__PURE__ */ jsx(SelectItem, {
				value,
				children: label
			}, value)) })]
		});
	}
	// src/install/folderPaths.ts
	function openDirectory(path) {
		if (/[\\/]$/.test(path)) return path;
		return path + (path.includes("\\") || /^[a-z]:$/i.test(path) ? "\\" : "/");
	}
	function startingDirectory(selected, base) {
		if (selected) return openDirectory(selected);
		const path = base?.trim() || "~";
		return openDirectory(/^(?:~|\/|\\\\|[a-z]:[\\/])/i.test(path) ? path : "~/" + path);
	}
	function parentDirectory(directory) {
		const path = directory.replace(/[\\/]+$/, "");
		if (!path || /^[a-z]:$/i.test(path) || /^\\\\[^\\]+\\[^\\]+$/.test(path)) return null;
		return path.slice(0, Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1) || null;
	}
	function folderRequest(environmentId, query) {
		const path = query === "~" || /^[a-z]:$/i.test(query) ? openDirectory(query) : query;
		if (!/^(?:~[\\/]|\/|[a-z]:[\\/]|\\\\[^\\]+\\[^\\]+)/i.test(path) || path.includes("\0") || path.split(/[\\/]/).includes("..")) return null;
		const end = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
		const directory = /^\\\\[^\\]+\\[^\\]+$/.test(path) ? openDirectory(path) : path.slice(0, end);
		return {
			request: {
				environmentId,
				input: { partialPath: directory }
			},
			filter: path.slice(directory.length)
		};
	}
	function folderChoices(listing, filter, showHidden) {
		const { data, error, isPending } = listing;
		if (error || isPending || !data) return {
			entries: [],
			selected: null,
			message: error ?? "Loading folders…"
		};
		const needle = filter.normalize().toLowerCase();
		const entries = data.entries.filter(({ name }) => (showHidden || filter.startsWith(".") || !name.startsWith(".")) && (!needle || name.normalize().toLowerCase().includes(needle)));
		const exactIndex = filter ? entries.findIndex(({ name }) => name === filter) : -1;
		if (exactIndex > 0) entries.unshift(...entries.splice(exactIndex, 1));
		const exact = exactIndex < 0 ? null : entries[0];
		const selected = filter ? exact?.fullPath ?? null : data.parentPath;
		let message = null;
		if (!entries.length) {
			if (filter) message = "No matching folders.";
			else if (data.entries.length) message = "Only hidden folders here.";
			else message = "No subfolders found. You may not have permission to list this folder.";
		}
		return {
			entries,
			selected,
			message
		};
	}
	// src/install/FolderPicker.tsx
	var suggestionLimit = 50;
	function FolderCommands({ environmentId, initial, choose, cancel }) {
		const input = useRef(null);
		const highlighted = useRef(null);
		const [query, setQuery] = useState(initial);
		const [hidden, setHidden] = useState(false);
		const target = folderRequest(environmentId, query);
		const listing = useEnvironmentQuery(target ? filesystemEnvironment.browse(target.request) : null);
		const filter = target?.filter ?? "";
		const { entries, selected, message } = folderChoices(listing, filter, hidden);
		const up = target && parentDirectory(listing.data?.parentPath ?? target.request.input.partialPath);
		const path = target && selected && isAbsolutePath(selected) ? selected : null;
		const navigate = (folder) => {
			highlighted.current = null;
			setQuery(openDirectory(folder));
			input.current?.focus();
		};
		return /* @__PURE__ */ jsxs(Command, {
			mode: "none",
			value: query,
			autoHighlight: false,
			onValueChange: setQuery,
			onItemHighlighted: (value) => {
				highlighted.current = typeof value === "string" ? value : null;
			},
			children: [
				/* @__PURE__ */ jsx(CommandInput, {
					ref: input,
					"aria-label": "Folder path",
					placeholder: "Type or paste a folder path",
					startAddon: /* @__PURE__ */ jsx(FolderOpen, {}),
					autoComplete: "off",
					dir: "ltr",
					spellCheck: false,
					onPaste: (event) => {
						const pasted = event.clipboardData.getData("text/plain").trim().replace(/^(["'])(.*)\1$/, "$2");
						if (isAbsolutePath(pasted) || /^~([\\/]|$)/.test(pasted)) {
							event.preventDefault();
							highlighted.current = null;
							setQuery(pasted);
						}
					},
					onKeyDown: (event) => {
						if (event.nativeEvent.isComposing || event.keyCode === 229) return;
						const active = entries.find((entry) => entry.fullPath === highlighted.current);
						if (event.key === "ArrowUp" && event.altKey && up) {
							event.preventDefault();
							navigate(up);
						} else if (event.key === "Enter" && (event.metaKey || event.ctrlKey || !active)) {
							event.preventBaseUIHandler();
							event.preventDefault();
							if (path) choose(path);
							else if (entries.length === 1 && entries[0]) navigate(entries[0].fullPath);
						} else if (event.key === "Tab" && !event.shiftKey) {
							const completion = active ?? (filter && entries.length === 1 ? entries[0] : null);
							if (!completion) return;
							event.preventDefault();
							navigate(completion.fullPath);
						}
					}
				}),
				/* @__PURE__ */ jsxs(CommandPanel, {
					className: "flex min-h-0 flex-col",
					children: [/* @__PURE__ */ jsx(CommandList, {
						"aria-label": "Folders",
						children: entries.slice(0, suggestionLimit).map(({ name, fullPath }) => /* @__PURE__ */ jsxs(CommandItem, {
							value: fullPath,
							onClick: () => navigate(fullPath),
							children: [/* @__PURE__ */ jsx(Folder, { className: "size-4 shrink-0" }), /* @__PURE__ */ jsx("span", {
								className: "truncate",
								dir: "auto",
								children: name
							})]
						}, fullPath))
					}), !target || message ? /* @__PURE__ */ jsx("p", {
						role: listing.error || !target && query ? "alert" : "status",
						className: "px-4 py-3 text-sm text-muted-foreground wrap-anywhere",
						children: target ? message : "Enter an absolute path or a path under ~/ and leave out .. segments."
					}) : entries.length > suggestionLimit && /* @__PURE__ */ jsxs("p", {
						role: "status",
						className: "px-4 py-2 text-xs text-muted-foreground",
						children: [entries.length - suggestionLimit, " more folders. Keep typing to narrow the list."]
					})]
				}),
				/* @__PURE__ */ jsxs(CommandFooter, {
					className: "flex-wrap",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsxs(Button, {
							variant: "ghost",
							size: "xs",
							disabled: !up,
							onClick: () => up && navigate(up),
							children: [/* @__PURE__ */ jsx(ArrowUp, {}), " Up"]
						}), /* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-2 text-xs",
							children: [/* @__PURE__ */ jsx(Checkbox, {
								checked: hidden,
								onCheckedChange: setHidden
							}), " Show hidden"]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							onClick: cancel,
							children: "Cancel"
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							disabled: !path,
							onClick: () => path && choose(path),
							children: "Use folder"
						})]
					})]
				})
			]
		});
	}
	/** Mount once per environment so a choice cannot cross filesystems. */
	function FolderPicker({ environmentId, disabled, folderLabel, initialDirectory = "", action = "Inspect folder", inspect }) {
		const environment = useEnvironment(environmentId);
		const access = useFilesystemReadAccess(environmentId);
		const [path, setPath] = useState("");
		const [open, setOpen] = useState(false);
		if (environment?.connection.phase !== "connected") return /* @__PURE__ */ jsx("p", {
			role: "alert",
			children: "Reconnect to the selected environment."
		});
		if (!access.canReadFiles) return access.isPending ? /* @__PURE__ */ jsx("p", {
			role: "status",
			children: "Checking folder access…"
		}) : /* @__PURE__ */ jsx("p", {
			role: "alert",
			children: access.error ?? "This connection does not have permission to read folders."
		});
		const label = environment.label || environmentId;
		return /* @__PURE__ */ jsxs("div", {
			className: "grid gap-2",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-medium",
				children: folderLabel
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [/* @__PURE__ */ jsxs(CommandDialog, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ jsxs(CommandDialogTrigger, {
						disabled,
						render: /* @__PURE__ */ jsx(Button, {
							variant: "outline",
							className: "min-w-0 flex-1 justify-start"
						}),
						children: [/* @__PURE__ */ jsx(FolderOpen, {}), /* @__PURE__ */ jsx("span", {
							className: "truncate",
							title: path,
							children: path || "Choose folder…"
						})]
					}), /* @__PURE__ */ jsxs(CommandDialogPopup, {
						"aria-label": `Choose a folder on ${label}`,
						className: "overflow-hidden",
						children: [/* @__PURE__ */ jsxs(CommandListHeading, {
							className: "px-4 pt-3",
							children: ["Choose a folder on ", label]
						}), /* @__PURE__ */ jsx(FolderCommands, {
							environmentId,
							initial: startingDirectory(path || initialDirectory, environment.serverConfig?.settings.addProjectBaseDirectory),
							cancel: () => setOpen(false),
							choose: (folder) => {
								setPath(folder);
								setOpen(false);
							}
						})]
					})]
				}), path && /* @__PURE__ */ jsx(Button, {
					size: "sm",
					disabled,
					onClick: () => inspect({
						kind: "environment",
						environmentId,
						label,
						path
					}),
					children: action
				})]
			})]
		});
	}
	// src/install/EnvironmentFolder.tsx
	function EnvironmentOption({ id }) {
		return /* @__PURE__ */ jsx("option", {
			value: id,
			children: useEnvironmentLabel(id) ?? id
		});
	}
	function EnvironmentSelect({ value, disabled, onChange }) {
		const ids = useConnectedEnvironmentIds();
		const target = value && ids.includes(value) ? value : null;
		return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("label", {
			className: "grid gap-2",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-medium",
				children: "Connected environment"
			}), /* @__PURE__ */ jsxs("select", {
				className: "h-9 rounded-md border bg-background px-2 text-sm",
				value: target ?? "",
				disabled: !ids.length || disabled,
				onChange: (e) => onChange(ids.find((item) => item === e.target.value) ?? null),
				children: [/* @__PURE__ */ jsx("option", {
					value: "",
					children: ids.length ? "Choose an environment" : "No environments connected"
				}), ids.map((item) => /* @__PURE__ */ jsx(EnvironmentOption, { id: item }, item))]
			})]
		}), value && !target && /* @__PURE__ */ jsx("p", {
			role: "alert",
			children: "Reconnect to the selected environment."
		})] });
	}
	function EnvironmentFolder({ disabled, inspect, action }) {
		const ids = useConnectedEnvironmentIds();
		const [id, setId] = useState(null);
		const target = id && ids.includes(id) ? id : null;
		return /* @__PURE__ */ jsxs("div", {
			className: "max-w-xl space-y-4",
			children: [/* @__PURE__ */ jsx(EnvironmentSelect, {
				value: id,
				disabled,
				onChange: setId
			}), target && /* @__PURE__ */ jsx(FolderPicker, {
				folderLabel: "Catalog folder",
				environmentId: target,
				disabled,
				action,
				inspect
			}, target)]
		});
	}
	// src/settings/PluginSources.tsx
	function libraryList(installation) {
		try {
			return {
				items: installation ? readLibraries(installation) : [],
				error: ""
			};
		} catch (error) {
			return {
				items: [],
				error: String(error)
			};
		}
	}
	function CatalogUpdates({ library, change }) {
		if (library.origin.kind !== "github") return /* @__PURE__ */ jsx("span", {
			className: "text-muted-foreground",
			children: "Current files"
		});
		const options = [{
			value: "releases",
			label: "Releases"
		}, {
			value: "latest",
			label: "Latest from " + (/\/tree\/([^/]+)/.exec(library.origin.url)?.[1] ?? "main")
		}];
		return /* @__PURE__ */ jsxs(Select, {
			items: options,
			value: library.latest ? "latest" : "releases",
			onValueChange: (next) => change(next === "latest" ? "latest" : "releases"),
			children: [/* @__PURE__ */ jsx(SelectTrigger, {
				size: "sm",
				"aria-label": `Updates from ${library.name}`,
				className: "min-w-0",
				children: /* @__PURE__ */ jsx(SelectValue, {})
			}), /* @__PURE__ */ jsx(SelectPopup, { children: options.map(({ value, label }) => /* @__PURE__ */ jsx(SelectItem, {
				value,
				children: label
			}, value)) })]
		});
	}
	function SourceRow({ library, change }) {
		const [confirm, setConfirm] = useState(false);
		const remote = library.origin.kind === "environment" ? library.origin : null;
		const connected = useEnvironmentConnected(remote?.environmentId ?? null);
		const builtIn = libraryId(library) === libraryId(defaultLibrary);
		return /* @__PURE__ */ jsxs(TableRow, { children: [/* @__PURE__ */ jsxs(TableCell, {
			className: "whitespace-normal wrap-anywhere",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "font-medium",
					children: library.name
				}),
				remote && !connected && /* @__PURE__ */ jsx("span", {
					className: "text-muted-foreground",
					children: "Offline"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "text-muted-foreground sm:hidden",
					children: address(library)
				}),
				!confirm && /* @__PURE__ */ jsx("div", {
					className: "mt-2 sm:hidden",
					children: /* @__PURE__ */ jsx(CatalogUpdates, {
						library,
						change
					})
				})
			]
		}), confirm ? /* @__PURE__ */ jsxs(TableCell, {
			colSpan: 4,
			className: "whitespace-normal",
			children: ["Remove this catalog? Installed plugins and their update paths will stay on this device.", /* @__PURE__ */ jsxs("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					size: "sm",
					variant: "ghost",
					onClick: () => setConfirm(false),
					children: "Cancel"
				}), /* @__PURE__ */ jsx(Button, {
					size: "sm",
					variant: "destructive-outline",
					onClick: () => change("remove"),
					children: "Remove catalog"
				})]
			})]
		}) : /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(TableCell, {
				className: "hidden whitespace-normal wrap-anywhere sm:table-cell",
				children: /* @__PURE__ */ jsx("span", {
					className: "text-muted-foreground",
					children: address(library)
				})
			}),
			/* @__PURE__ */ jsx(TableCell, {
				className: "hidden sm:table-cell",
				children: /* @__PURE__ */ jsx(CatalogUpdates, {
					library,
					change
				})
			}),
			/* @__PURE__ */ jsx(TableCell, {
				className: "text-center",
				children: /* @__PURE__ */ jsx(Switch, {
					size: "sm",
					"aria-label": `Show ${library.name} in Browse`,
					checked: !library.hidden,
					onCheckedChange: (shown) => change(shown ? "show" : "hide")
				})
			}),
			/* @__PURE__ */ jsx(TableCell, { children: !builtIn && /* @__PURE__ */ jsx(Button, {
				size: "icon-sm",
				variant: "ghost-destructive",
				"aria-label": `Remove ${library.name}`,
				onClick: () => setConfirm(true),
				children: /* @__PURE__ */ jsx(Trash2, {})
			}) })
		] })] });
	}
	function PluginSources({ installation, libraries, readError, onChange }) {
		const [error, setError] = useState("");
		const [confirmReset, setConfirmReset] = useState(false);
		const [mode, setMode] = useState(null);
		const [name, setName] = useState("");
		const [url, setUrl] = useState("");
		const [busy, setBusy] = useState(false);
		const request = useRef(null);
		useEffect(() => () => request.current?.abort(), []);
		function reset() {
			request.current?.abort();
			setError("");
			setMode(null);
			setName("");
			setUrl("");
			setBusy(false);
		}
		async function save(input, action = "add") {
			const controller = new AbortController();
			request.current = controller;
			setBusy(true);
			try {
				let library;
				if (typeof input === "string") {
					const source = await githubSource(input, controller.signal);
					await discoverCatalog(source);
					controller.signal.throwIfAborted();
					library = {
						name: name.trim(),
						origin: source.origin
					};
				} else {
					library = input;
					if (action === "add") {
						if (!library.name) throw Error("Enter a catalog name.");
						await loadLibrary(library, controller.signal);
						controller.signal.throwIfAborted();
					}
				}
				onChange(changeLibraries(installation, library, action));
				if (action === "releases" || action === "latest" || action === "remove") recheckPluginUpdates();
				reset();
			} catch (error) {
				if (!controller.signal.aborted) {
					setError(String(error));
					setBusy(false);
				}
			}
		}
		return /* @__PURE__ */ jsxs(SettingsSection, {
			title: mode ? "Add catalog" : "Catalogs",
			headerAction: readError ? null : mode ? /* @__PURE__ */ jsx(Button, {
				size: "sm",
				variant: "outline",
				onClick: reset,
				children: "Cancel"
			}) : /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				variant: "outline",
				onClick: () => setMode("Environment"),
				children: [/* @__PURE__ */ jsx(Plus, {}), "Add catalog"]
			}),
			children: [
				(error || readError) && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "p-4 text-sm text-destructive",
					children: error || readError
				}),
				readError && /* @__PURE__ */ jsx(SettingsRow, {
					title: "Could not read plugin catalogs",
					description: "Reset removes all saved catalogs and restores the community catalog. Installed plugins and their update paths stay intact.",
					control: /* @__PURE__ */ jsxs("div", {
						className: "flex gap-2",
						children: [confirmReset && /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setConfirmReset(false),
							children: "Cancel"
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "destructive-outline",
							onClick: () => {
								if (!confirmReset) {
									setConfirmReset(true);
									return;
								}
								try {
									onChange(resetLibraries(installation));
									recheckPluginUpdates();
									setError("");
									setConfirmReset(false);
								} catch (error) {
									setError(String(error));
								}
							},
							children: confirmReset ? "Confirm reset" : "Reset catalogs…"
						})]
					})
				}),
				mode && /* @__PURE__ */ jsxs("div", {
					className: "space-y-3 p-4 text-sm",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "flex gap-2",
							children: ["Environment", "GitHub"].map((value) => /* @__PURE__ */ jsx(Button, {
								size: "sm",
								disabled: busy,
								variant: mode === value ? "default" : "outline",
								"aria-pressed": mode === value,
								onClick: () => setMode(value),
								children: value
							}, value))
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "grid max-w-xl gap-2",
							children: ["Catalog name", /* @__PURE__ */ jsx(Input, {
								disabled: busy,
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "Personal plugins"
							})]
						}),
						mode === "Environment" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("p", {
							className: "text-muted-foreground",
							children: "Select a folder containing plugin folders or a marketplace.json file."
						}), /* @__PURE__ */ jsx(EnvironmentFolder, {
							action: busy ? "Checking…" : "Add catalog",
							disabled: busy,
							inspect: (origin) => void save({
								name: name.trim(),
								origin
							})
						})] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("label", {
							className: "grid max-w-xl gap-2",
							children: ["Public GitHub repository or folder with marketplace.json", /* @__PURE__ */ jsx(Input, {
								value: url,
								disabled: busy,
								onChange: (e) => setUrl(e.target.value),
								placeholder: "https://github.com/owner/repository"
							})]
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							disabled: busy || !name.trim() || !url.trim(),
							onClick: () => void save(url),
							children: busy ? "Checking…" : "Add catalog"
						})] })
					]
				}),
				!readError && !mode && /* @__PURE__ */ jsxs(Table, {
					layout: "fixed",
					"aria-label": "Plugin catalogs",
					children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableHead, {
							className: "sm:w-[25%]",
							children: "Catalog"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "hidden sm:table-cell",
							children: "URL or folder"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "hidden w-44 sm:table-cell",
							children: "Updates"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "w-20 text-center",
							children: "Visible"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "w-12",
							children: /* @__PURE__ */ jsx("span", {
								className: "sr-only",
								children: "Remove"
							})
						})
					] }) }), /* @__PURE__ */ jsx(TableBody, { children: libraries.map((library) => /* @__PURE__ */ jsx(SourceRow, {
						library,
						change: (action) => void save(library, action)
					}, libraryId(library))) })]
				}),
				!readError && !mode && /* @__PURE__ */ jsxs("p", {
					className: "px-4 py-3 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ jsx("strong", { children: "Releases" }),
						" offers a plugin when its author releases it, or its latest files if it has no releases. ",
						/* @__PURE__ */ jsx("strong", { children: "Latest" }),
						" offers every change as soon as it is pushed."
					]
				})
			]
		});
	}
	// src/install/CatalogCardGrid.tsx
	function entryLabel(entry) {
		return pluginDisplayName({ id: entry.name });
	}
	function PluginCardIcon({ source }) {
		const ref = useRef(null);
		const [loaded, setLoaded] = useState();
		useEffect(() => {
			if (!ref.current || loaded?.source === source) return;
			let active = true;
			const observer = new IntersectionObserver(([card]) => {
				if (!card?.isIntersecting) return;
				observer.disconnect();
				readCatalogLogo(source).then((logo) => {
					if (active && logo) setLoaded({
						source,
						logo
					});
				}).catch((cause) => {
					if (active) setLoaded({
						source,
						error: cause instanceof Error ? cause.message : "Could not load plugin logo."
					});
				});
			});
			observer.observe(ref.current);
			return () => {
				active = false;
				observer.disconnect();
			};
		}, [source, loaded]);
		const logo = loaded?.source === source ? loaded.logo : void 0;
		const artwork = /* @__PURE__ */ jsx("span", {
			ref,
			className: "flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/40",
			children: /* @__PURE__ */ jsx(PluginLogo, { card: logo })
		});
		return loaded?.source === source && loaded.error ? /* @__PURE__ */ jsx(SharedTooltipTrigger, {
			render: artwork,
			label: loaded.error
		}) : artwork;
	}
	function catalogStatus(entry, installedIds) {
		const installed = installedIds.get(entry.name);
		if (!installed) return null;
		if (!samePluginOrigin(installed.origin, entry.source.origin)) return "ID in use";
		return installed.enabled ? "Installed" : "Disabled";
	}
	function CatalogCardGrid({ entries, filter, onFilterChange, installedIds, disabled, empty, onSelect }) {
		const needle = filter.trim().toLowerCase();
		const matches = entries.filter((entry) => catalogSearchText(entry.name, entryLabel(entry), entry.description, entry.keywords).includes(needle));
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-4",
			children: [(entries.length > 3 || entries.some((entry) => entry.keywords?.length) || !!filter) && /* @__PURE__ */ jsxs(InputGroup, { children: [/* @__PURE__ */ jsx(InputGroupAddon, { children: /* @__PURE__ */ jsx(Search, { "aria-hidden": true }) }), /* @__PURE__ */ jsx(InputGroupInput, {
				type: "search",
				"aria-label": "Filter plugins",
				placeholder: "Filter plugins…",
				value: filter,
				onChange: (event) => onFilterChange(event.target.value)
			})] }), matches.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground",
				children: needle ? `No plugins match “${filter.trim()}”.` : empty
			}) : /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3",
				children: matches.map((entry) => {
					const installed = catalogStatus(entry, installedIds);
					return /* @__PURE__ */ jsxs("button", {
						type: "button",
						disabled,
						className: "flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border p-4 text-start outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60",
						onClick: () => onSelect(entry),
						children: [/* @__PURE__ */ jsx(PluginCardIcon, { source: entry.source }), /* @__PURE__ */ jsxs("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("span", {
										className: "truncate font-medium",
										children: entryLabel(entry)
									}), installed && /* @__PURE__ */ jsx(Badge, {
										size: "sm",
										variant: "secondary",
										children: installed
									})]
								}),
								/* @__PURE__ */ jsx("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: entry.library ?? entry.source.label
								}),
								entry.description && /* @__PURE__ */ jsx("span", {
									className: "mt-1.5 line-clamp-2 text-xs text-muted-foreground wrap-anywhere",
									children: entry.description
								})
							]
						})]
					}, JSON.stringify([
						entry.library,
						entry.source.label,
						entry.name
					]));
				})
			})]
		});
	}
	// src/install/useEnvironmentPlugins.ts
	/** Keeps what each environment has for as long as the installer is open. */
	function useEnvironmentPlugins() {
		const [found, setFound] = useState({});
		const [requests] = useState(() => /* @__PURE__ */ new Map());
		useEffect(() => () => {
			for (const request of requests.values()) request.abort();
			requests.clear();
		}, [requests]);
		const refresh = (environmentId, label) => {
			requests.get(environmentId)?.abort();
			const request = new AbortController();
			requests.set(environmentId, request);
			const save = (value) => setFound((current) => ({
				...current,
				[environmentId]: value
			}));
			save(void 0);
			discoverEnvironmentPlugins({
				environmentId,
				label
			}, request.signal).then((value) => {
				if (!request.signal.aborted) save(value);
			}, (cause) => {
				if (request.signal.aborted) return;
				requests.delete(environmentId);
				const message = cause instanceof Error ? cause.message : String(cause);
				save({
					entries: [],
					errors: [message],
					failed: true
				});
			});
		};
		return {
			found,
			refresh,
			find(environmentId, label) {
				if (!requests.has(environmentId)) refresh(environmentId, label);
			}
		};
	}
	/** Looks for an environment's plugins once its files can be read. */
	function useFoundPlugins(search, environmentId) {
		const label = useEnvironmentLabel(environmentId) ?? environmentId;
		const access = useFilesystemReadAccess(environmentId);
		const find = useRef(search.find);
		find.current = search.find;
		useEffect(() => {
			if (access.canReadFiles) find.current(environmentId, label);
		}, [
			access.canReadFiles,
			environmentId,
			label
		]);
		return {
			label,
			access,
			result: search.found[environmentId],
			refresh: () => search.refresh(environmentId, label)
		};
	}
	// src/install/EnvironmentList.tsx
	function describe({ entries, errors, failed }, installedIds) {
		if (failed) return "Couldn’t check for plugins";
		const installed = entries.filter((entry) => {
			const status = catalogStatus(entry, installedIds);
			return status === "Installed" || status === "Disabled";
		}).length;
		return [
			entries.length ? `${entries.length} ${entries.length === 1 ? "plugin" : "plugins"}` : !errors.length && "No plugins found",
			installed > 0 && `${installed} installed`,
			errors.length > 0 && `${errors.length} couldn’t be read`
		].filter(Boolean).join(" · ");
	}
	function EnvironmentRow({ environmentId, search, installedIds, disabled, onSelect }) {
		const { label, access, result } = useFoundPlugins(search, environmentId);
		const kind = useEnvironmentMachine(environmentId);
		const status = !access.canReadFiles && !access.isPending ? "Can’t read files on this environment" : result ? describe(result, installedIds) : "Checking…";
		return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
			type: "button",
			disabled,
			className: "flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60",
			onClick: onSelect,
			children: [
				/* @__PURE__ */ jsx(EnvironmentMachineIcon, {
					"aria-hidden": true,
					kind,
					className: "size-4 shrink-0 text-muted-foreground"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ jsx("span", {
						className: "block truncate font-medium",
						children: label
					}), /* @__PURE__ */ jsx("span", {
						className: "block truncate text-xs text-muted-foreground",
						children: status
					})]
				}),
				/* @__PURE__ */ jsx(ChevronRight, {
					"aria-hidden": true,
					className: "size-4 shrink-0 text-muted-foreground"
				})
			]
		}) });
	}
	function EnvironmentList({ onSelect, ...props }) {
		const ids = useConnectedEnvironmentIds();
		if (!ids.length) return /* @__PURE__ */ jsx("p", {
			className: "rounded-lg border border-dashed p-6 text-center text-muted-foreground",
			children: "No environments connected."
		});
		return /* @__PURE__ */ jsx("ul", {
			"aria-label": "Connected environments",
			className: "max-w-3xl divide-y overflow-hidden rounded-lg border",
			children: ids.map((id) => /* @__PURE__ */ jsx(EnvironmentRow, {
				...props,
				environmentId: id,
				onSelect: () => onSelect(id)
			}, id))
		});
	}
	// src/install/EnvironmentPlugins.tsx
	/** One environment's plugins, then any other folder on it. */
	function EnvironmentPlugins({ environmentId, search, installedIds, disabled, onSelect, inspect }) {
		const connected = useConnectedEnvironmentIds().includes(environmentId);
		const { access, result, refresh } = useFoundPlugins(search, environmentId);
		const [filter, setFilter] = useState("");
		if (!connected) return /* @__PURE__ */ jsx("p", {
			role: "alert",
			children: "Reconnect to this environment to read its plugins."
		});
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-6",
			children: [access.canReadFiles && /* @__PURE__ */ jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-medium",
							children: pluginHome
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							disabled: disabled || !result,
							onClick: refresh,
							children: "Refresh"
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: "Add a plugin folder here, or save other locations in Browse → Manage → Add catalog."
					}),
					!result && /* @__PURE__ */ jsx("p", {
						role: "status",
						children: "Looking for plugins…"
					}),
					result?.errors.map((message) => /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-destructive wrap-anywhere",
						children: message
					}, message)),
					result && (result.entries.length > 0 || !result.errors.length) && /* @__PURE__ */ jsx(CatalogCardGrid, {
						entries: result.entries.map((entry) => ({
							...entry,
							library: entry.source.origin?.kind === "environment" ? entry.source.origin.path : entry.source.label
						})),
						filter,
						onFilterChange: setFilter,
						installedIds,
						disabled,
						empty: "No plugins found here. Add a folder containing plugin.json, then refresh.",
						onSelect
					})
				]
			}), /* @__PURE__ */ jsx("section", {
				className: "max-w-xl space-y-4 border-t pt-4 first:border-t-0 first:pt-0",
				children: /* @__PURE__ */ jsx(FolderPicker, {
					environmentId,
					disabled,
					folderLabel: "Another plugin or catalog folder",
					inspect
				})
			})]
		});
	}
	// src/shared/PluginPackagePreview.tsx
	function PluginReviewLayout({ preview, children }) {
		return /* @__PURE__ */ jsxs("div", {
			className: "flex min-h-full flex-col-reverse justify-end gap-6 lg:h-full lg:flex-row lg:justify-start",
			children: [/* @__PURE__ */ jsx("div", {
				className: "flex min-w-0 flex-col lg:min-h-0 lg:flex-1",
				children: preview
			}), /* @__PURE__ */ jsx("div", {
				className: "shrink-0 lg:w-80 lg:overflow-y-auto",
				children
			})]
		});
	}
	function PluginSourceText({ source }) {
		const parsed = URL.parse(source.trim());
		if (parsed && parsed.protocol === "https:" && parsed.hostname) return /* @__PURE__ */ jsx("a", {
			href: parsed.href,
			target: "_blank",
			rel: "noreferrer noopener",
			className: "break-all text-foreground underline-offset-2 hover:underline",
			children: source
		});
		return /* @__PURE__ */ jsx(Fragment, { children: source });
	}
	function PluginSourceJump({ item, origin, label, className }) {
		const webUrl = pluginSourceWebUrl(item);
		const folder = usePluginFolderLocation(origin);
		const canOpenFolder = Boolean(useSourceEditorPickerConfig(folder?.location));
		if (!webUrl && !canOpenFolder) return null;
		return /* @__PURE__ */ jsxs("div", {
			className: cn("flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs", className),
			children: [label && /* @__PURE__ */ jsx("span", {
				className: "text-muted-foreground",
				children: label
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-x-3 gap-y-1.5",
				children: [folder && canOpenFolder && /* @__PURE__ */ jsx(SourceEditorPicker, {
					...folder.location,
					isFolder: true,
					tooltipTitle: folder.isProject ? "Open project in preferred editor" : "Open source folder in preferred editor"
				}), webUrl && /* @__PURE__ */ jsxs(SharedTooltipTrigger, {
					label: webUrl,
					render: /* @__PURE__ */ jsx(InlineButton, { render: /* @__PURE__ */ jsx("a", {
						href: webUrl,
						target: "_blank",
						rel: "noreferrer noopener"
					}) }),
					children: [formatSourceUrlLabel(webUrl), /* @__PURE__ */ jsx(ExternalLink, {
						"aria-hidden": true,
						className: "size-3"
					})]
				})]
			})]
		});
	}
	function PluginOverview({ item, pkg, origin, status, logo = /* @__PURE__ */ jsx(PluginLogo, {
		item,
		pkg
	}), children }) {
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-4",
					children: [logo, /* @__PURE__ */ jsxs("div", {
						className: "min-w-0 flex-1 space-y-1",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("h3", {
										className: "text-lg font-semibold wrap-anywhere",
										children: pluginDisplayName(item)
									}),
									item.version && /* @__PURE__ */ jsx(Badge, {
										size: "sm",
										variant: "outline",
										children: item.version
									}),
									status && /* @__PURE__ */ jsx(Badge, {
										size: "sm",
										variant: "outline",
										children: status
									}),
									item.license && /* @__PURE__ */ jsxs(Badge, {
										size: "sm",
										variant: "outline",
										className: "max-w-full whitespace-normal wrap-anywhere",
										children: [item.license, " license"]
									})
								]
							}),
							item.author && /* @__PURE__ */ jsxs("p", {
								className: "text-sm text-muted-foreground wrap-anywhere",
								children: ["By ", item.author]
							}),
							item.description && /* @__PURE__ */ jsx("p", {
								className: "text-sm leading-relaxed wrap-anywhere",
								children: item.description
							}),
							/* @__PURE__ */ jsx(PluginSourceJump, {
								item,
								origin,
								className: "pt-1"
							})
						]
					})]
				}),
				children,
				pkg?.screenshots?.length ? /* @__PURE__ */ jsx(ScreenshotGallery, { screenshots: pkg.screenshots }) : null,
				pkg?.readme?.trim() && /* @__PURE__ */ jsx("div", {
					className: "border-t pt-5",
					children: /* @__PURE__ */ jsx(SourceMarkdown, { text: pkg.readme })
				})
			]
		});
	}
	function PluginPackagePreview({ item, pkg, origin }) {
		const [tab, setTab] = useState("Overview");
		const views = [{
			id: "Overview",
			label: "Overview"
		}, ...pkg.files.length > 0 ? [{
			id: "Source",
			label: `Source (${pkg.files.length})`
		}] : []];
		const activeTab = views.some((view) => view.id === tab) ? tab : views[0]?.id ?? "Source";
		return /* @__PURE__ */ jsxs("section", {
			"aria-label": "Plugin preview",
			className: "flex min-h-0 flex-1 flex-col gap-3",
			children: [views.length > 1 && /* @__PURE__ */ jsx(ToggleGroup, {
				"aria-label": "Preview",
				className: "shrink-0",
				value: [activeTab],
				onValueChange: ([next]) => {
					const selected = views.find((item) => item.id === next);
					if (selected) setTab(selected.id);
				},
				children: views.map((item) => /* @__PURE__ */ jsx(ToggleGroupItem, {
					value: item.id,
					children: item.label
				}, item.id))
			}), activeTab === "Source" ? /* @__PURE__ */ jsx(PluginSourceFiles, {
				item,
				origin,
				root: item.id,
				files: pkg.files
			}) : /* @__PURE__ */ jsx("div", {
				className: "min-h-0 flex-1 space-y-5 rounded-lg border p-5 lg:overflow-y-auto lg:overscroll-contain",
				children: /* @__PURE__ */ jsx(PluginOverview, {
					item,
					pkg,
					origin
				})
			})]
		});
	}
	function resolveScreenshotImage(shot, theme) {
		return shot[theme] ?? shot.src ?? shot.dark ?? shot.light;
	}
	function screenshotKey(shot, index) {
		return shot.src?.path ?? shot.dark?.path ?? shot.light?.path ?? String(index);
	}
	function ScreenshotGallery({ screenshots }) {
		const { resolvedTheme } = useTheme();
		const [themeOverride, setThemeOverride] = useState(null);
		const [index, setIndex] = useState(0);
		const [expanded, setExpanded] = useState(false);
		const previewTheme = themeOverride ?? resolvedTheme;
		const current = screenshots[index] ?? screenshots[0];
		const image = current ? resolveScreenshotImage(current, previewTheme) : void 0;
		if (!current || !image) return null;
		const multiple = screenshots.length > 1;
		const hasThemePair = Boolean(current.light && current.dark);
		const singleThemeLabel = !hasThemePair ? current.dark && !current.light && !current.src ? "Dark" : current.light && !current.dark && !current.src ? "Light" : null : null;
		const prev = () => setIndex((i) => (i - 1 + screenshots.length) % screenshots.length);
		const next = () => setIndex((i) => (i + 1) % screenshots.length);
		const themeToggle = hasThemePair ? /* @__PURE__ */ jsxs(ToggleGroup, {
			"aria-label": "Screenshot theme",
			size: "sm",
			value: [previewTheme],
			onValueChange: ([value]) => {
				if (value === "light" || value === "dark") setThemeOverride(value);
			},
			children: [/* @__PURE__ */ jsxs(ToggleGroupItem, {
				value: "light",
				"aria-label": "Light mode screenshot",
				children: [/* @__PURE__ */ jsx(Sun, {
					className: "size-3.5",
					"aria-hidden": true
				}), "Light"]
			}), /* @__PURE__ */ jsxs(ToggleGroupItem, {
				value: "dark",
				"aria-label": "Dark mode screenshot",
				children: [/* @__PURE__ */ jsx(Moon, {
					className: "size-3.5",
					"aria-hidden": true
				}), "Dark"]
			})]
		}) : null;
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-2.5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "group relative overflow-hidden rounded-lg border bg-muted/30",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "flex max-h-[22rem] min-h-44 items-center justify-center p-2",
							children: /* @__PURE__ */ jsx("img", {
								src: image.dataUrl,
								alt: current.alt ?? `Plugin screenshot ${index + 1}`,
								className: "max-h-[21rem] w-full rounded object-contain"
							})
						}),
						/* @__PURE__ */ jsx(Button, {
							type: "button",
							size: "icon-xs",
							variant: "media-action",
							"aria-label": "Expand screenshot",
							className: "absolute top-2.5 right-2.5",
							onClick: () => setExpanded(true),
							children: /* @__PURE__ */ jsx(Expand, {
								className: "size-3.5",
								"aria-hidden": true
							})
						}),
						multiple && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Button, {
							type: "button",
							size: "icon-xs",
							variant: "media-navigation",
							"aria-label": "Previous screenshot",
							className: "absolute top-1/2 left-2.5 -translate-y-1/2",
							onClick: prev,
							children: /* @__PURE__ */ jsx(ChevronLeft, {
								className: "size-3.5",
								"aria-hidden": true
							})
						}), /* @__PURE__ */ jsx(Button, {
							type: "button",
							size: "icon-xs",
							variant: "media-navigation",
							"aria-label": "Next screenshot",
							className: "absolute top-1/2 right-2.5 -translate-y-1/2",
							onClick: next,
							children: /* @__PURE__ */ jsx(ChevronRight, {
								className: "size-3.5",
								"aria-hidden": true
							})
						})] })
					]
				}),
				(current.alt || multiple || hasThemePair || singleThemeLabel) && /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "flex min-w-0 flex-1 items-center gap-1.5 truncate",
						children: [/* @__PURE__ */ jsx(Image, {
							className: "size-3.5 shrink-0",
							"aria-hidden": true
						}), /* @__PURE__ */ jsx("span", {
							className: "truncate",
							children: current.alt ?? image.path
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [
							singleThemeLabel && /* @__PURE__ */ jsx("span", {
								className: "text-muted-foreground",
								children: singleThemeLabel
							}),
							themeToggle,
							multiple && /* @__PURE__ */ jsxs("span", {
								className: "tabular-nums",
								children: [
									index + 1,
									" / ",
									screenshots.length
								]
							})
						]
					})]
				}),
				multiple && /* @__PURE__ */ jsx("div", {
					className: "flex gap-2 overflow-x-auto pb-1",
					children: screenshots.map((shot, i) => {
						const thumb = resolveScreenshotImage(shot, previewTheme);
						if (!thumb) return null;
						return /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-label": shot.alt ?? `View screenshot ${i + 1}`,
							"aria-pressed": i === index,
							onClick: () => setIndex(i),
							className: cn("h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-muted/30 p-0.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", i === index ? "border-primary ring-1 ring-inset ring-primary/40" : "border-border/60 opacity-75 hover:opacity-100"),
							children: /* @__PURE__ */ jsx("img", {
								src: thumb.dataUrl,
								alt: "",
								className: "h-full w-full rounded-sm object-cover"
							})
						}, screenshotKey(shot, i));
					})
				}),
				/* @__PURE__ */ jsx(Dialog, {
					open: expanded,
					onOpenChange: setExpanded,
					children: /* @__PURE__ */ jsxs(DialogPopup, {
						className: "max-w-5xl",
						children: [/* @__PURE__ */ jsx(DialogTitle, {
							className: "sr-only",
							children: current.alt ?? `Screenshot ${index + 1}`
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-3 p-3",
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex max-h-[80dvh] items-center justify-center overflow-hidden rounded-lg bg-muted/20 p-2",
								children: /* @__PURE__ */ jsx("img", {
									src: image.dataUrl,
									alt: current.alt ?? `Plugin screenshot ${index + 1}`,
									className: "max-h-[76dvh] w-full rounded object-contain"
								})
							}), (current.alt || multiple || hasThemePair) && /* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ jsx("span", {
									className: "truncate",
									children: current.alt ?? image.path
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex shrink-0 items-center gap-2",
									children: [themeToggle, multiple && /* @__PURE__ */ jsxs(Fragment, { children: [
										/* @__PURE__ */ jsx(Button, {
											size: "xs",
											variant: "outline",
											onClick: prev,
											children: "Previous"
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "tabular-nums",
											children: [
												index + 1,
												" / ",
												screenshots.length
											]
										}),
										/* @__PURE__ */ jsx(Button, {
											size: "xs",
											variant: "outline",
											onClick: next,
											children: "Next"
										})
									] })]
								})]
							})]
						})]
					})
				})
			]
		});
	}
	function PluginSourceFiles({ item, snapshot, origin, files, root, editing, onEditing, onReview }) {
		const [path, setPath] = useState();
		const file = files.find((item) => item.path === path);
		const external = usePluginSourceLocation(snapshot, file);
		const effectiveOrigin = origin ?? snapshot?.origin;
		return /* @__PURE__ */ jsxs("div", {
			className: "flex min-h-0 flex-1 flex-col gap-2",
			children: [item && /* @__PURE__ */ jsx(PluginSourceJump, {
				item,
				origin: effectiveOrigin,
				label: "Source",
				className: "justify-between rounded-lg border bg-muted/20 px-3 py-1.5"
			}), /* @__PURE__ */ jsx(SourceFileBrowser, {
				paths: files.map((item) => item.path),
				path: file?.path,
				onBrowse: () => setPath(void 0),
				onSelect: setPath,
				lockSelection: editing,
				label: "Plugin files",
				children: file && /* @__PURE__ */ jsx(SourcePreview, {
					file,
					root,
					location: external?.location,
					installedCopy: !!snapshot,
					notice: external?.message,
					onReview: onEditing && onReview ? (text) => onReview(file.path, text) : void 0,
					onEditing
				}, file.path)
			})]
		});
	}
	// src/shared/PluginUses.tsx
	/** Lists what the author says the plugin touches. Pass `previous` to mark additions in an update. */
	function PluginUses({ item, previous }) {
		const before = previous && listUses(previous);
		const { rows, note } = describeUses(item);
		return /* @__PURE__ */ jsxs("section", {
			"aria-label": "What this plugin uses",
			className: "space-y-2 rounded-lg border bg-muted/20 p-3 text-xs",
			children: [
				/* @__PURE__ */ jsx("h4", {
					className: "font-medium",
					children: "What this plugin uses"
				}),
				rows.length > 0 && /* @__PURE__ */ jsx("ul", {
					className: "list-disc space-y-1 pl-4",
					children: rows.map(({ id, label }) => /* @__PURE__ */ jsxs("li", { children: [label, before && !before.includes(id) && /* @__PURE__ */ jsx(Badge, {
						size: "sm",
						variant: "warning",
						className: "ml-1.5",
						children: "New"
					})] }, id))
				}),
				/* @__PURE__ */ jsx("p", {
					className: "leading-relaxed text-muted-foreground",
					children: note
				})
			]
		});
	}
	// src/install/InstallReview.tsx
	function InstallReview({ review, disabled, installing, error, install, onBack }) {
		const { rows } = usePluginState();
		const { item } = review;
		const incompatible = pluginCompatibilityError(item);
		const existing = rows.find((row) => row.id === item.id);
		const reserved = existing && !existing.clientInstalled;
		return /* @__PURE__ */ jsx("div", {
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
			children: /* @__PURE__ */ jsx(PluginReviewLayout, {
				preview: /* @__PURE__ */ jsx(PluginPackagePreview, {
					item,
					pkg: preparedToPackage(review),
					origin: review.snapshot.origin
				}, item.id + ":" + item.revision),
				children: /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-medium",
									children: "Review installation"
								}),
								/* @__PURE__ */ jsx(Badge, {
									size: "sm",
									variant: "outline",
									children: item.format === "html" ? "HTML view" : "JavaScript"
								}),
								existing && !reserved && /* @__PURE__ */ jsx(Badge, {
									size: "sm",
									variant: "secondary",
									children: "Replacing installed copy"
								})
							]
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("dt", { children: "ID" }),
								/* @__PURE__ */ jsx("dd", {
									className: "break-all font-mono",
									children: item.id
								}),
								item.author && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Author" }), /* @__PURE__ */ jsx("dd", {
									className: "break-all",
									children: item.author
								})] }),
								/* @__PURE__ */ jsx("dt", { children: "Source" }),
								/* @__PURE__ */ jsx("dd", {
									className: "break-all",
									children: item.source ? /* @__PURE__ */ jsx(PluginSourceText, { source: item.source }) : null
								}),
								item.repository && item.repository !== item.source && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Repository" }), /* @__PURE__ */ jsx("dd", {
									className: "break-all",
									children: /* @__PURE__ */ jsx(PluginSourceText, { source: item.repository })
								})] }),
								item.format === "html" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "API origins" }), /* @__PURE__ */ jsx("dd", {
									className: "break-all",
									children: item.connect?.join(", ") || "None (offline)"
								})] }),
								/* @__PURE__ */ jsx("dt", { children: "Revision" }),
								/* @__PURE__ */ jsx("dd", {
									className: "break-all font-mono",
									children: item.revision.slice(0, 12)
								})
							]
						}),
						reserved || existing?.development ? /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive",
							children: reserved ? "This plugin ID belongs to the frontend checkout. Manage it from Settings → Plugins." : "Development mode is on for this plugin. Turn it off in the plugin’s Settings before installing another copy."
						}) : /* @__PURE__ */ jsxs(Fragment, { children: [
							existing && /* @__PURE__ */ jsxs("p", {
								className: "text-xs text-muted-foreground wrap-anywhere",
								children: [
									"Replaces the stored copy from ",
									existing.source,
									" on this device."
								]
							}),
							/* @__PURE__ */ jsx(PluginUses, { item }),
							incompatible && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "text-sm text-destructive",
								children: incompatible
							}),
							/* @__PURE__ */ jsx("p", {
								className: "rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground",
								children: item.format === "html" ? "Scripts run inside a nested sandboxed frame. WebRTC may allow network connections beyond the listed API origins. Only install from an author you trust." : "JavaScript plugins run with full frontend privileges and can read conversations, access connected environments, and run commands."
							}),
							error && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "text-xs text-destructive wrap-anywhere",
								children: error
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ jsx(ApproveInstall, {
									prepared: review,
									current: existing,
									disabled: disabled || !!incompatible,
									run: install,
									label: installing ? "Installing…" : existing ? "Replace plugin" : "Install plugin"
								}), /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									disabled: installing,
									onClick: onBack,
									children: "Back"
								})]
							})
						] })
					]
				})
			})
		});
	}
	// src/install/InstallPluginDialog.tsx
	var sourceTabs = {
		Browse: {
			icon: Store,
			description: "Browse plugins from your saved catalogs."
		},
		GitHub: {
			icon: GitBranch,
			description: "Install from a public GitHub repository, subfolder, or catalog. Requests are pinned to the reviewed commit."
		},
		Environment: {
			icon: Server,
			description: `Choose an environment to see the plugins in its ${pluginHome} folder or inspect another folder. Review each plugin before installing.`
		},
		"Local folder": {
			icon: FolderOpen,
			description: "Inspect and install a plugin or catalog directory from this device. Original files stay where they are."
		}
	};
	function InstallPluginDialog({ onClose }) {
		const { catalog, rows, busy } = usePluginState();
		const search = useEnvironmentPlugins();
		const [environmentId, setEnvironmentId] = useState(null);
		const environmentLabel = useEnvironmentLabel(environmentId) ?? environmentId;
		const [tab, setTab] = useState("Browse");
		const [url, setUrl] = useState("");
		const [libraries, setLibraries] = useState(() => libraryList(catalog?.installation));
		const [scope, setScope] = useState(() => catalog ? defaultCatalog(catalog.installation, libraries.items) : "");
		const [groups, setGroups] = useState([]);
		const [choices, setChoices] = useState();
		const [filter, setFilter] = useState("");
		const [review, setReview] = useState();
		const [error, setError] = useState("");
		const [checking, setChecking] = useState(false);
		const [installing, setInstalling] = useState(false);
		const folder = useRef(null);
		const controller = useRef(null);
		useEffect(() => () => controller.current?.abort(), []);
		useEffect(() => {
			const request = new AbortController();
			for (const library of libraries.items) {
				if (library.hidden) continue;
				const id = libraryId(library);
				loadLibrary(library, request.signal).catch((cause) => ({
					entries: [],
					errors: [String(cause)]
				})).then((result) => {
					if (!request.signal.aborted) setGroups((current) => [...current, {
						id,
						name: library.name,
						...result
					}]);
				});
			}
			return () => request.abort();
		}, [libraries]);
		const sources = libraries.items.filter((item) => !item.hidden).map((item) => groups.find((group) => group.id === libraryId(item)) ?? {
			id: libraryId(item),
			name: item.name,
			entries: void 0,
			errors: [],
			transfer: void 0
		});
		const visible = sources.filter((group) => !scope || scope === group.id);
		const entries = visible.flatMap((group) => (group.entries ?? []).map((entry) => ({
			...entry,
			library: group.name
		})));
		const disabled = checking || installing || busy || !catalog;
		const installedIds = new Map(rows.map((row) => [row.id, {
			origin: row.clientInstalled ? (pluginManagement.originalCopy(row.id) ?? pluginManagement.installedCopy(row.id))?.origin : void 0,
			enabled: row.enabled
		}]));
		function selectTab(next) {
			if (installing) return;
			controller.current?.abort();
			controller.current = null;
			setChecking(false);
			setTab(next);
			setEnvironmentId(null);
			setError("");
			setReview(void 0);
			setChoices(void 0);
			setFilter("");
		}
		async function openSource(source) {
			setChecking(true);
			setError("");
			controller.current?.abort();
			const request = new AbortController();
			controller.current = request;
			try {
				const root = await source(request.signal);
				const result = await pluginManagement.inspect(root, request.signal);
				if (request.signal.aborted) return;
				if (Array.isArray(result)) {
					if (choices) throw Error("This entry points to another catalog. Select a plugin directory.");
					setChoices(result);
					setFilter("");
				} else setReview(result);
			} catch (cause) {
				if (request.signal.aborted || cause instanceof DOMException && cause.name === "AbortError") return;
				setError(cause instanceof Error ? cause.message : String(cause));
			} finally {
				if (controller.current === request) {
					controller.current = null;
					setChecking(false);
				}
			}
		}
		async function install(commit) {
			if (!review) return;
			setError("");
			setInstalling(true);
			try {
				await commit();
				toastManager.add({
					type: "success",
					title: `Installed ${review.item.title ?? review.item.id}`
				});
				onClose();
			} catch (cause) {
				setError(cause instanceof Error ? cause.message : String(cause));
			} finally {
				setInstalling(false);
			}
		}
		const item = review?.item;
		const reviewName = item ? pluginDisplayName(item) : void 0;
		return /* @__PURE__ */ jsx(Dialog, {
			open: true,
			onOpenChange: (open) => {
				if (!open && !installing) {
					controller.current?.abort();
					onClose();
				}
			},
			children: /* @__PURE__ */ jsx(ToolDetailPopup, { children: /* @__PURE__ */ jsxs("div", {
				className: "flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row",
				children: [/* @__PURE__ */ jsx(DialogSidebar, {
					title: "Install plugin",
					icon: /* @__PURE__ */ jsx(Blocks, {
						"aria-hidden": true,
						className: "size-5 shrink-0"
					}),
					description: "Review a plugin from the catalog, GitHub, a connected environment or this device.",
					children: /* @__PURE__ */ jsx("nav", {
						"aria-label": "Installation methods",
						className: "flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap",
						children: Object.keys(sourceTabs).map((key) => {
							const Icon = sourceTabs[key].icon;
							return /* @__PURE__ */ jsx(DialogNavItem, {
								active: tab === key,
								disabled: installing,
								icon: /* @__PURE__ */ jsx(Icon, { "aria-hidden": true }),
								label: key,
								onSelect: () => selectTab(key)
							}, key);
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex min-h-0 min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ jsxs("header", {
						className: "flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 border-b ps-5 pe-2",
						children: [/* @__PURE__ */ jsxs(WorkspaceBreadcrumb, {
							ariaLabel: "Install plugin breadcrumb",
							className: "flex-1",
							children: [
								/* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
									className: "shrink-0",
									children: /* @__PURE__ */ jsx(WorkspaceBreadcrumbText, { children: "Install plugin" })
								}),
								/* @__PURE__ */ jsx(WorkspaceBreadcrumbSeparator, {}),
								/* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
									current: !review && !choices && !environmentId,
									className: "shrink-0",
									children: review || choices || environmentId ? /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "cursor-pointer hover:text-foreground hover:underline",
										disabled: installing,
										onClick: () => {
											setError("");
											setReview(void 0);
											setChoices(void 0);
											setEnvironmentId(null);
										},
										children: tab
									}) : tab
								}),
								environmentId && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(WorkspaceBreadcrumbSeparator, {}), /* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
									current: !review && !choices,
									children: review || choices ? /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "cursor-pointer truncate hover:text-foreground hover:underline",
										disabled: installing,
										onClick: () => {
											setError("");
											setReview(void 0);
											setChoices(void 0);
										},
										children: environmentLabel
									}) : /* @__PURE__ */ jsx(WorkspaceBreadcrumbText, { children: environmentLabel })
								})] }),
								choices && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(WorkspaceBreadcrumbSeparator, {}), /* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
									current: !review,
									className: "shrink-0",
									children: review ? /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "cursor-pointer hover:text-foreground hover:underline",
										disabled: installing,
										onClick: () => {
											setError("");
											setReview(void 0);
										},
										children: "Catalog"
									}) : "Catalog"
								})] }),
								reviewName && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(WorkspaceBreadcrumbSeparator, {}), /* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
									current: true,
									children: /* @__PURE__ */ jsx(WorkspaceBreadcrumbText, { children: reviewName })
								})] })
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "flex h-11 shrink-0 items-center",
							children: !installing && /* @__PURE__ */ jsx(AppRouteModalClose, {})
						})]
					}), checking ? /* @__PURE__ */ jsxs("div", {
						className: "flex flex-1 flex-col items-center justify-center gap-3 p-8 text-muted-foreground",
						children: [
							/* @__PURE__ */ jsx(Spinner, { className: "size-5" }),
							/* @__PURE__ */ jsx("p", { children: "Inspecting plugin files…" }),
							/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => {
									controller.current?.abort();
									setChecking(false);
								},
								children: "Cancel"
							})
						]
					}) : review && item ? /* @__PURE__ */ jsx(InstallReview, {
						review,
						disabled,
						installing,
						error,
						install,
						onBack: () => {
							setReview(void 0);
							setError("");
						}
					}) : choices ? /* @__PURE__ */ jsxs("div", {
						className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
						children: [error && /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "mb-4 text-destructive wrap-anywhere",
							children: error
						}), /* @__PURE__ */ jsx(CatalogCardGrid, {
							entries: choices,
							filter,
							onFilterChange: setFilter,
							installedIds,
							disabled,
							empty: "No plugins found in this catalog.",
							onSelect: (entry) => void openSource(() => entry.source)
						})]
					}) : /* @__PURE__ */ jsxs("div", {
						className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:px-8 md:pb-8",
						children: [
							!environmentId && /* @__PURE__ */ jsx("p", {
								className: "mb-4 text-muted-foreground",
								children: sourceTabs[tab].description
							}),
							error && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive wrap-anywhere",
								children: error
							}),
							tab === "Browse" ? /* @__PURE__ */ jsxs(Fragment, { children: [
								/* @__PURE__ */ jsxs("div", {
									className: "mb-4 flex items-center gap-2",
									children: [/* @__PURE__ */ jsx(CatalogSelect, {
										label: "Filter by catalog",
										libraries: libraries.items,
										value: scope,
										onChange: (value) => {
											setScope(value);
											setFilter("");
										}
									}), /* @__PURE__ */ jsxs(Dialog, { children: [/* @__PURE__ */ jsx(DialogTrigger, {
										render: /* @__PURE__ */ jsx(Button, {
											variant: "outline",
											disabled: !catalog
										}),
										children: "Manage"
									}), /* @__PURE__ */ jsxs(DialogPopup, {
										className: "max-w-3xl",
										children: [/* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Manage catalogs" }) }), /* @__PURE__ */ jsx(DialogPanel, { children: catalog && /* @__PURE__ */ jsx(PluginSources, {
											installation: catalog.installation,
											libraries: libraries.items,
											readError: libraries.error,
											onChange: (items) => {
												setLibraries({
													items,
													error: ""
												});
												setGroups([]);
												if (scope && !items.some((item) => !item.hidden && libraryId(item) === scope)) setScope("");
											}
										}) })]
									})] })]
								}),
								libraries.error && /* @__PURE__ */ jsx("p", {
									role: "alert",
									children: libraries.error
								}),
								visible.map((group) => /* @__PURE__ */ jsxs("div", { children: [
									!group.entries && /* @__PURE__ */ jsxs("p", {
										className: "mb-2 text-muted-foreground",
										children: [
											"Loading ",
											group.name,
											"…"
										]
									}),
									group.transfer && catalog && /* @__PURE__ */ jsx(Button, {
										size: "sm",
										onClick: () => {
											if (!group.transfer) return;
											try {
												setLibraries({
													items: acceptTransfer(catalog.installation, group.transfer),
													error: ""
												});
												setGroups([]);
											} catch (cause) {
												setError(String(cause));
											}
										},
										children: "Accept new owner"
									}),
									group.errors.map((message) => /* @__PURE__ */ jsxs("p", {
										role: "alert",
										className: "mb-2 text-destructive wrap-anywhere",
										children: [
											group.name,
											" · ",
											message
										]
									}, message))
								] }, group.id)),
								(entries.length > 0 || visible.every((group) => group.entries)) && /* @__PURE__ */ jsx(CatalogCardGrid, {
									entries,
									filter,
									onFilterChange: setFilter,
									installedIds,
									disabled,
									empty: sources.length ? "No plugins available." : "Choose Manage to add or show a catalog.",
									onSelect: (entry) => void openSource(() => entry.source)
								})
							] }) : tab === "Environment" ? environmentId ? /* @__PURE__ */ jsx(EnvironmentPlugins, {
								environmentId,
								search,
								installedIds,
								disabled,
								onSelect: (entry) => void openSource(() => entry.source),
								inspect: (origin) => void openSource((signal) => environmentSource(origin, signal))
							}, environmentId) : /* @__PURE__ */ jsx(EnvironmentList, {
								search,
								installedIds,
								disabled,
								onSelect: (id) => {
									setError("");
									setEnvironmentId(id);
								}
							}) : tab === "GitHub" ? /* @__PURE__ */ jsxs("form", {
								className: "max-w-xl space-y-4",
								onSubmit: (event) => {
									event.preventDefault();
									if (url.trim() && catalog) openSource((signal) => openGithubLink(catalog.installation, url, signal));
								},
								children: [
									/* @__PURE__ */ jsxs("label", {
										className: "block space-y-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-medium",
											children: "Repository, folder, or catalog URL"
										}), /* @__PURE__ */ jsx(Input, {
											autoFocus: true,
											value: url,
											disabled,
											placeholder: "https://github.com/owner/repository",
											onChange: (event) => setUrl(event.target.value)
										})]
									}),
									/* @__PURE__ */ jsxs("p", {
										className: "text-xs text-muted-foreground",
										children: [
											"Supports repository roots, single-branch tree paths (",
											/* @__PURE__ */ jsx("code", { children: "/tree/main/plugins/my-plugin" }),
											"), and catalogs with",
											" ",
											/* @__PURE__ */ jsx("code", { children: "marketplace.json" }),
											". Screenshots declared in",
											" ",
											/* @__PURE__ */ jsx("code", { children: "plugin.json" }),
											" and an optional ",
											/* @__PURE__ */ jsx("code", { children: "README.md" }),
											" are loaded for review."
										]
									}),
									/* @__PURE__ */ jsx(Button, {
										type: "submit",
										size: "sm",
										disabled: disabled || !url.trim(),
										children: "Inspect URL"
									})
								]
							}) : /* @__PURE__ */ jsx("div", {
								className: "max-w-xl space-y-4",
								children: /* @__PURE__ */ jsx("div", {
									className: "rounded-lg border border-dashed p-6",
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex flex-col items-start gap-3",
										children: [
											/* @__PURE__ */ jsx(FolderOpen, {
												className: "size-6 text-muted-foreground",
												"aria-hidden": true
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ jsx("p", {
													className: "font-medium",
													children: "Choose a plugin or catalog folder"
												}), /* @__PURE__ */ jsxs("p", {
													className: "text-xs text-muted-foreground",
													children: [
														"Select the plugin root containing ",
														/* @__PURE__ */ jsx("code", { children: "plugin.json" }),
														" and the UI subfolder, or a catalog folder with ",
														/* @__PURE__ */ jsx("code", { children: "marketplace.json" }),
														"."
													]
												})]
											}),
											/* @__PURE__ */ jsxs(Button, {
												variant: "outline",
												size: "sm",
												disabled,
												onClick: () => folder.current?.click(),
												children: [/* @__PURE__ */ jsx(FolderOpen, { "aria-hidden": true }), "Choose folder…"]
											}),
											/* @__PURE__ */ jsx("input", {
												type: "file",
												hidden: true,
												multiple: true,
												ref: folder,
												webkitdirectory: "",
												onChange: (event) => {
													const files = Array.from(event.currentTarget.files ?? []);
													event.currentTarget.value = "";
													if (files.length) openSource(() => folderSource(files));
												}
											})
										]
									})
								})
							})
						]
					})]
				})]
			}) })
		});
	}
	// src/installed/AgentTask.tsx
	function AgentTask({ task, origin, development, onClose, onOpened }) {
		const { catalog } = usePluginState();
		const local = useLocalEnvironmentId();
		const remote = origin?.kind === "environment" ? origin : null;
		let target = null;
		if (remote) target = {
			environmentId: remote.environmentId,
			directory: environmentDirectory(remote)
		};
		else if (catalog?.root && local) target = {
			environmentId: local,
			directory: catalog.root,
			projectRoot: catalog.root,
			verify: () => verifyCheckout(catalog, local)
		};
		const afterward = development ? "The folder is checked for changes after the agent finishes." : remote ? "Check for updates after the agent finishes." : "Refresh plugins after the agent finishes.";
		return /* @__PURE__ */ jsx(AgentTaskDialog, {
			...task,
			open: true,
			onOpenChange: (open) => {
				if (!open) onClose();
			},
			description: "Opens a draft for you to review before sending. " + afterward,
			target,
			onOpened
		});
	}
	// src/updates/PackageComparison.tsx
	/** Compares a reviewed package with the copy in use. */
	function PackageComparison({ current, currentFormat, next }) {
		const [tab, setTab] = useState("Changes");
		return /* @__PURE__ */ jsxs("section", {
			"aria-label": "Plugin changes",
			className: "flex min-h-0 flex-1 flex-col gap-3",
			children: [/* @__PURE__ */ jsxs(ToggleGroup, {
				"aria-label": "Review view",
				className: "shrink-0",
				value: [tab],
				onValueChange: ([next]) => {
					if (next === "Changes" || next === "Preview") setTab(next);
				},
				children: [/* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "Changes",
					children: "Changes"
				}), /* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "Preview",
					children: "Preview"
				})]
			}), tab === "Changes" ? /* @__PURE__ */ jsx(Suspense, {
				fallback: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground",
					children: [/* @__PURE__ */ jsx(Spinner, { className: "size-4" }), "Preparing diff…"]
				}),
				children: /* @__PURE__ */ jsx(PluginDiffView, {
					current,
					...currentFormat ? { currentFormat } : {},
					next
				})
			}) : /* @__PURE__ */ jsx(PluginPackagePreview, {
				item: next.item,
				pkg: preparedToPackage(next),
				origin: next.snapshot.origin
			}, next.item.revision)]
		});
	}
	// src/installed/DevelopmentReview.tsx
	function DevelopmentReview({ name, review, installed, disabled, saving, run, onBack }) {
		const { item, snapshot } = review;
		const incompatible = pluginCompatibilityError(item);
		const origin = snapshot.origin;
		const connected = useEnvironmentConnectedWithConfig(origin?.kind === "environment" ? origin.environmentId : null);
		return /* @__PURE__ */ jsx(PluginReviewLayout, {
			preview: /* @__PURE__ */ jsx(PackageComparison, {
				current: installed.snapshot,
				currentFormat: installed.item.format,
				next: review
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxs("h3", {
							className: "font-medium",
							children: [
								"Run ",
								name,
								" from this folder"
							]
						}), /* @__PURE__ */ jsx(Badge, {
							size: "sm",
							variant: "outline",
							children: item.format === "html" ? "HTML view" : "JavaScript"
						})]
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground",
						children: [
							/* @__PURE__ */ jsx("dt", { children: "Folder" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: snapshot.source
							}),
							/* @__PURE__ */ jsx("dt", { children: "Version" }),
							/* @__PURE__ */ jsx("dd", { children: item.version ?? "None" }),
							installed && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Installed" }), /* @__PURE__ */ jsx("dd", { children: installed.item.version ?? "None" })] }),
							item.format === "html" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "API origins" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: item.connect?.join(", ") || "None (offline)"
							})] })
						]
					}),
					/* @__PURE__ */ jsx(PluginUses, {
						item,
						previous: installed.item
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: "The original installation stays unchanged and returns when you turn development mode off."
					}),
					!connected && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: "Reconnect to the selected environment to continue."
					}),
					incompatible && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: incompatible
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ jsx(ApproveDevelopment, {
							prepared: review,
							disabled: disabled || !!incompatible || !connected,
							run
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							disabled: saving,
							onClick: onBack,
							children: "Back"
						})]
					})
				]
			})
		});
	}
	// src/installed/CustomizeWithAgent.tsx
	function CustomizeWithAgent({ id, name, origin, disabled, setTask }) {
		return /* @__PURE__ */ jsx(Button, {
			variant: "outline",
			size: "sm",
			disabled,
			onClick: () => setTask({
				title: `Customize ${name}`,
				message: `Customize the ${id} plugin in ${JSON.stringify(environmentDirectory(origin))} on ${origin.label}. Inspect the existing files first and ask if the changes aren’t clear. Preserve local edits, rebuild if needed and leave installation to me.

Changes I want:
`
			}),
			children: "Customize with agent…"
		});
	}
	// src/installed/DevelopmentSetup.tsx
	var foundIn = {
		project: "Found in a T3 project",
		catalog: "Found in a saved catalog",
		"plugins-folder": "Found in the plugins folder"
	};
	var message = (cause) => cause instanceof Error ? cause.message : String(cause);
	function DevelopmentSetup({ environmentId, disabled, onEnvironment, onReview, ...target }) {
		const connected = useConnectedEnvironmentIds();
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-4 border-t pt-4",
			children: [/* @__PURE__ */ jsx(EnvironmentSelect, {
				value: environmentId,
				disabled,
				onChange: onEnvironment
			}), environmentId && connected.includes(environmentId) && /* @__PURE__ */ jsx(SourcePicker, {
				...target,
				environmentId,
				disabled,
				onReview
			}, environmentId)]
		});
	}
	function SourcePicker({ id, name, installation, current, environmentId, disabled, onReview }) {
		const label = useEnvironmentLabel(environmentId) ?? environmentId;
		const [attempt, setAttempt] = useState(0);
		const [result, setResult] = useState();
		const [chosen, setChosen] = useState();
		const [inspecting, setInspecting] = useState(false);
		const [error, setError] = useState("");
		const inspection = useRef(null);
		useEffect(() => {
			const request = new AbortController();
			findDevelopmentSources({
				id,
				installation,
				target: {
					environmentId,
					label
				},
				projects: readProjects()
			}, request.signal).catch((cause) => ({
				matches: [],
				errors: [message(cause)]
			})).then((found) => {
				if (!request.signal.aborted) setResult(found);
			});
			return () => request.abort();
		}, [
			attempt,
			environmentId,
			id,
			installation,
			label
		]);
		useEffect(() => () => inspection.current?.abort(), []);
		async function inspect(origin) {
			if (samePluginOrigin(current, origin)) {
				setError("Already using this folder.");
				return;
			}
			inspection.current?.abort();
			const request = new AbortController();
			inspection.current = request;
			setInspecting(true);
			setError("");
			try {
				const prepared = await inspectSource(environmentSource(origin, request.signal), request.signal);
				if (request.signal.aborted) return;
				if (Array.isArray(prepared)) throw Error("This folder is a catalog. Choose the plugin’s own folder inside it.");
				if (prepared.item.id !== id) throw Error(`This folder contains the plugin “${prepared.item.id}”, not “${id}”. Choose a folder that contains ${name}.`);
				onReview(prepared);
			} catch (cause) {
				if (!request.signal.aborted) setError(message(cause));
			} finally {
				if (inspection.current === request) {
					inspection.current = null;
					setInspecting(false);
				}
			}
		}
		const matches = result?.matches ?? [];
		const selected = chosen ?? matches.find((match) => samePluginOrigin(current, match.origin)) ?? (matches.length === 1 ? matches[0] : void 0);
		const busy = disabled || inspecting;
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-4",
			children: [
				!result ? /* @__PURE__ */ jsxs("p", {
					role: "status",
					children: [
						"Looking for ",
						name,
						" on ",
						label,
						"…"
					]
				}) : /* @__PURE__ */ jsxs(Fragment, { children: [
					result.errors.map((text) => /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-xs text-destructive wrap-anywhere",
						children: text
					}, text)),
					matches.length > 0 ? /* @__PURE__ */ jsxs("fieldset", {
						className: "space-y-2",
						disabled: busy,
						children: [/* @__PURE__ */ jsx("legend", {
							className: "mb-2 font-medium",
							children: matches.length === 1 ? "Matching folder" : "Choose a folder"
						}), matches.map((match) => {
							const folder = environmentDirectory(match.origin);
							return /* @__PURE__ */ jsxs("label", {
								className: "flex cursor-pointer items-start gap-2.5 rounded-lg border p-3",
								children: [/* @__PURE__ */ jsx("input", {
									type: "radio",
									name: "development-folder",
									className: "mt-0.5",
									checked: selected === match,
									onChange: () => setChosen(match)
								}), /* @__PURE__ */ jsxs("span", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ jsx("span", {
										className: "block break-all",
										children: folder
									}), /* @__PURE__ */ jsxs("span", {
										className: "block text-xs text-muted-foreground",
										children: [
											match.version ? `Version ${match.version}` : "No version",
											" ·",
											" ",
											foundIn[match.from]
										]
									})]
								})]
							}, folder);
						})]
					}) : /* @__PURE__ */ jsxs("p", { children: [
						result.errors.length ? "No matching folder found in the places that could be read." : `No folder containing ${name} was found.`,
						" ",
						"Browse to it below."
					] }),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [matches.length > 0 && /* @__PURE__ */ jsx(Button, {
							size: "sm",
							disabled: busy || !selected || samePluginOrigin(current, selected.origin),
							onClick: () => selected && void inspect(selected.origin),
							children: "Review folder"
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							disabled: busy,
							onClick: () => {
								setResult(void 0);
								setChosen(void 0);
								setAttempt((value) => value + 1);
							},
							children: "Search again"
						})]
					})
				] }),
				/* @__PURE__ */ jsx(FolderPicker, {
					initialDirectory: current?.environmentId === environmentId ? environmentDirectory(current) : "",
					environmentId,
					disabled: busy,
					folderLabel: matches.length ? "Another plugin folder" : "Plugin folder",
					action: "Review folder",
					inspect: (origin) => void inspect(origin)
				}),
				inspecting && /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("p", {
						role: "status",
						children: "Reading the plugin files…"
					}), /* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => {
							inspection.current?.abort();
							inspection.current = null;
							setInspecting(false);
						},
						children: "Cancel"
					})]
				}),
				error && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "text-destructive wrap-anywhere",
					children: error
				})
			]
		});
	}
	// src/installed/DevelopmentSetting.tsx
	function statusText({ state, origin }) {
		if (typeof state === "object") return state.error;
		switch (state) {
			case "off": return "Off";
			case "paused": return "Paused while the plugin is off.";
			case "reload": return "Reload the frontend to run the saved build.";
			case "disconnected": return `Not connected to ${origin?.label ?? "the environment"}. Checks resume after it reconnects.`;
			case "updates-off": return "Checks are off because your organization turned off updates.";
			case "enabled": return "Waiting for the next check.";
			case "checking": return "Checking for changes…";
			case "current": return "Up to date. If it has a build step, rebuild to see source edits.";
			case "available": return "Changes available. See the update notification.";
		}
	}
	function DevelopmentSetting({ id, name, development, draft, onDraft, disabled, blocked = false, run, setTask }) {
		const { catalog } = usePluginState();
		const ids = useConnectedEnvironmentIds();
		const local = useLocalEnvironmentId();
		const { origin, state, fallback, check, stop } = development;
		const on = state !== "off";
		const original = development.originalBuiltIn ? "built-in" : "installed";
		const location = origin && `${origin.label} · ${environmentDirectory(origin)}`;
		const preselected = ids.length === 1 ? ids[0] : ids.find((item) => item === local);
		return /* @__PURE__ */ jsxs("section", {
			className: "space-y-3 rounded-lg border p-4",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "font-medium",
								children: "Development mode"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: fallback ? `The development copy failed, so the ${original} copy is running.` : on ? `Runs from this folder instead of the ${original} copy.` : `Run this plugin from a folder you're working in. Your ${original} copy is kept.`
							}),
							blocked && !on && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: "Unavailable because your organization turned off updates."
							})
						]
					}), /* @__PURE__ */ jsx(Switch, {
						"aria-label": "Development mode for " + name,
						checked: on || !!draft,
						disabled: disabled || blocked && !on,
						onCheckedChange: (value) => {
							if (on) {
								onDraft(null);
								run(stop);
							} else onDraft(value ? { environmentId: preselected ?? null } : null);
						}
					})]
				}),
				on && /* @__PURE__ */ jsxs(Fragment, { children: [
					location && /* @__PURE__ */ jsx(SharedTooltipTrigger, {
						label: location,
						className: "break-all",
						selectable: true,
						render: /* @__PURE__ */ jsx("p", {
							tabIndex: 0,
							className: "truncate text-xs"
						}),
						children: location
					}),
					/* @__PURE__ */ jsx("p", {
						role: typeof state === "object" ? "alert" : "status",
						className: typeof state === "object" ? "text-xs text-destructive wrap-anywhere" : "text-xs",
						children: statusText(development)
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-start gap-2",
						children: [
							state === "reload" && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								disabled,
								onClick: () => window.location.reload(),
								children: "Reload frontend"
							}),
							/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								disabled: disabled || !check,
								onClick: check,
								children: "Check for changes"
							}),
							/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								disabled: disabled || blocked && !draft,
								onClick: () => onDraft(draft ? null : {
									environmentId: origin?.environmentId ?? null,
									changing: true
								}),
								children: draft ? "Cancel folder change" : "Change folder…"
							}),
							origin && /* @__PURE__ */ jsx(CustomizeWithAgent, {
								id,
								name,
								origin,
								disabled,
								setTask
							})
						]
					})
				] }),
				draft && catalog && /* @__PURE__ */ jsx(DevelopmentSetup, {
					id,
					name,
					installation: catalog.installation,
					environmentId: draft.environmentId,
					disabled: disabled || blocked,
					current: origin,
					onEnvironment: (environmentId) => onDraft({
						...draft,
						environmentId
					}),
					onReview: (review) => onDraft({
						...draft,
						review
					})
				})
			]
		});
	}
	// src/installed/folderFiles.ts
	var readLimitMs = 3e4;
	var skipped = /(?:^|\/)(?:node_modules|\.git)(?:\/|$)/;
	/** Lists the folder's files. Each one is read from disk when it is opened. */
	function folderFiles(origin, entries) {
		return entries.filter(({ path, kind }) => kind === "file" && !skipped.test(path)).map(({ path }) => ({
			path,
			load: () => readFolderFile(origin, path)
		}));
	}
	async function readFolderFile(origin, path) {
		const atom = getProjectFileQueryAtom(origin.environmentId, environmentDirectory(origin), path);
		appAtomRegistry.refresh(atom);
		const exit = await runPromiseExit(timeout(getResult(appAtomRegistry, atom, { suspendOnWaiting: true }), readLimitMs));
		if (exit._tag === "Failure") throw squash(exit.cause);
		const file = exit.value;
		if (file.readOnly) throw Error("This link points outside the development folder.");
		if (file.truncated) throw Error("This file is over 1 MiB. Open it in an editor instead.");
		return file.contents;
	}
	// src/installed/DevelopmentSource.tsx
	function runningText({ state, fallback }) {
		if (fallback) return "The build from this folder failed, so the original copy is running.";
		switch (state) {
			case "current": return "At the last check, the running copy matched the built files here.";
			case "available": return "The built files here have changed since the running copy was saved. Apply the update from its notification.";
			case "reload": return "The running copy is not the saved build. Reload the frontend to run it.";
			case "checking": return "Checking whether the running copy matches the built files here…";
			case "paused": return "This plugin is not running.";
			default: return "The running copy may be older than these files.";
		}
	}
	/** Shows the development folder's own files, with the copy that is running one click away. */
	function DevelopmentSource({ development, children }) {
		const [view, setView] = useState("folder");
		const { origin } = development;
		if (!origin) return children;
		return /* @__PURE__ */ jsxs("div", {
			className: "flex min-h-0 flex-1 flex-col gap-3",
			children: [/* @__PURE__ */ jsxs(ToggleGroup, {
				"aria-label": "Files to show",
				className: "shrink-0",
				value: [view],
				onValueChange: ([next]) => {
					if (next) setView(next);
				},
				children: [/* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "folder",
					children: "Development folder"
				}), /* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "running",
					children: "Running copy"
				})]
			}), view === "running" ? /* @__PURE__ */ jsx("div", {
				className: "flex min-h-0 flex-1 flex-col",
				children
			}) : /* @__PURE__ */ jsx(DevelopmentFolder, {
				development,
				origin
			})]
		});
	}
	function PluginDevelopmentSource({ row, children }) {
		return /* @__PURE__ */ jsx(DevelopmentSource, {
			development: useDevelopmentControls(row),
			children
		});
	}
	function DevelopmentFolder({ development, origin }) {
		const path = environmentDirectory(origin);
		const connected = useEnvironmentConnectedWithConfig(origin.environmentId);
		const { data, error, isPending, refresh } = useProjectEntriesQuery(origin.environmentId, path);
		const [reads, setReads] = useState(0);
		const files = useMemo(() => data && folderFiles(origin, data.entries), [
			data,
			origin,
			reads
		]);
		if (!connected) return /* @__PURE__ */ jsxs("p", {
			role: "status",
			className: "text-muted-foreground",
			children: [
				"Not connected to ",
				origin.label,
				". The folder’s files appear here after it reconnects."
			]
		});
		const reload = () => {
			refresh();
			setReads((count) => count + 1);
		};
		return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start justify-between gap-3 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "min-w-0 space-y-1",
				children: [
					/* @__PURE__ */ jsxs("p", {
						className: "break-all",
						children: [
							origin.label,
							" · ",
							path
						]
					}),
					/* @__PURE__ */ jsxs("p", { children: [runningText(development), " If the plugin has a build step, source edits run only after a rebuild."] }),
					data?.truncated && /* @__PURE__ */ jsx("p", {
						role: "status",
						children: "This list is incomplete. Open the folder in an editor to see every file."
					})
				]
			}), /* @__PURE__ */ jsxs(Button, {
				size: "xs",
				variant: "outline",
				disabled: isPending,
				onClick: reload,
				children: [/* @__PURE__ */ jsx(RefreshCw, { "aria-hidden": true }), "Refresh files"]
			})]
		}), error ? /* @__PURE__ */ jsxs("div", {
			role: "alert",
			className: "space-y-1 text-destructive wrap-anywhere",
			children: [/* @__PURE__ */ jsx("p", { children: "Couldn’t list this folder. Check that it still exists and can be read." }), /* @__PURE__ */ jsx("p", {
				className: "text-xs",
				children: error
			})]
		}) : !files ? /* @__PURE__ */ jsxs("div", {
			role: "status",
			className: "flex flex-1 items-center justify-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ jsx(Spinner, {
				"aria-hidden": true,
				className: "size-4"
			}), "Loading folder…"]
		}) : !files.length ? /* @__PURE__ */ jsx("p", {
			className: "text-muted-foreground",
			children: "This folder has no files to show."
		}) : /* @__PURE__ */ jsx(PluginSourceFiles, {
			item: {},
			origin,
			root: path.split(/[\\/]/).findLast(Boolean) ?? path,
			files
		})] });
	}
	// src/installed/EnableReview.tsx
	function EnableReview({ selected, clientSnapshot, inspectable, disabled, saving, run, onClose }) {
		const origin = clientSnapshot?.origin;
		return /* @__PURE__ */ jsx(PluginReviewLayout, {
			preview: inspectable.loading ? /* @__PURE__ */ jsxs("div", {
				className: "flex flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground",
				children: [/* @__PURE__ */ jsx(Spinner, { className: "size-4" }), "Loading plugin files…"]
			}) : inspectable.pkg ? /* @__PURE__ */ jsx(PluginPackagePreview, {
				item: selected,
				pkg: inspectable.pkg,
				origin
			}) : /* @__PURE__ */ jsx("p", {
				className: "rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground",
				children: inspectable.error ?? "Source preview unavailable for this revision."
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-medium",
							children: pluginDisplayName(selected)
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-1.5",
							children: [selected.version && /* @__PURE__ */ jsxs(Badge, {
								size: "sm",
								variant: "outline",
								children: ["v", selected.version]
							}), /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "outline",
								children: selected.format === "html" ? "HTML view" : "JavaScript"
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground",
						children: [
							/* @__PURE__ */ jsx("dt", { children: "ID" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono",
								children: selected.id
							}),
							/* @__PURE__ */ jsx("dt", { children: "Source" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: selected.source ? /* @__PURE__ */ jsx(PluginSourceText, { source: selected.source }) : "Local build"
							}),
							selected.repository && selected.repository !== selected.source && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Repository" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: /* @__PURE__ */ jsx(PluginSourceText, { source: selected.repository })
							})] }),
							selected.format === "html" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "API origins" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: selected.connect?.join(", ") || "None (offline)"
							})] }),
							/* @__PURE__ */ jsx("dt", { children: "Revision" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono",
								children: selected.revision.slice(0, 12)
							})
						]
					}),
					/* @__PURE__ */ jsx(PluginUses, { item: selected }),
					/* @__PURE__ */ jsx("p", {
						className: "rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground",
						children: selected.format === "html" ? "Only enable HTML from an author you trust. This view can run scripts in a sandbox. WebRTC may allow network connections beyond the listed APIs." : "Only enable code you trust. Plugins can read conversations, access environments and run commands."
					}),
					selected.error && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-xs text-destructive",
						children: selected.error
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ jsx(ApproveEnable, {
							row: selected,
							disabled,
							run
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							disabled: saving,
							onClick: () => onClose(),
							children: "Cancel"
						})]
					})
				]
			})
		});
	}
	// src/installed/columns.tsx
	var optionalColumns = [["version", "Version"], ["source", "Source"]];
	var storageKey = "frontend.plugins.installedColumns";
	/** The installed list's optional columns, saved on this device. */
	function useColumns() {
		const [columns, setColumns] = useState(() => {
			const saved = localStorage.getItem(storageKey)?.split(",") ?? [];
			return optionalColumns.map(([id]) => id).filter((id) => saved.includes(id));
		});
		const toggle = (id, visible) => {
			const next = visible ? [...columns, id] : columns.filter((column) => column !== id);
			localStorage.setItem(storageKey, next.join(","));
			setColumns(next);
		};
		return {
			columns,
			toggle
		};
	}
	function ColumnsMenu({ columns, toggle }) {
		return /* @__PURE__ */ jsxs(Menu, { children: [/* @__PURE__ */ jsx(SharedTooltipTrigger, {
			render: /* @__PURE__ */ jsx(MenuTrigger, { render: /* @__PURE__ */ jsx(Button, {
				size: "icon-sm",
				variant: "ghost",
				"aria-label": "Choose columns"
			}) }),
			label: "Choose columns",
			children: /* @__PURE__ */ jsx(Columns3, {})
		}), /* @__PURE__ */ jsx(MenuPopup, {
			align: "end",
			children: optionalColumns.map(([id, label]) => /* @__PURE__ */ jsx(MenuCheckboxItem, {
				indicatorPlacement: "end",
				checked: columns.includes(id),
				onCheckedChange: (visible) => toggle(id, visible),
				children: label
			}, id))
		})] });
	}
	// src/installed/SourceText.tsx
	var iconClass = "size-3.5 shrink-0";
	function Text({ icon, label, detail }) {
		return /* @__PURE__ */ jsxs("span", {
			className: "flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground",
			title: detail ?? label,
			children: [icon, /* @__PURE__ */ jsx("span", {
				className: "truncate",
				children: label
			})]
		});
	}
	function EnvironmentText({ source }) {
		const kind = useEnvironmentMachine(source.environmentId);
		const label = useEnvironmentLabel(source.environmentId) ?? source.label;
		return /* @__PURE__ */ jsx(Text, {
			icon: /* @__PURE__ */ jsx(EnvironmentMachineIcon, {
				"aria-hidden": true,
				kind,
				className: iconClass
			}),
			label,
			detail: source.detail
		});
	}
	function SourceText({ source }) {
		if (source.kind === "environment") return /* @__PURE__ */ jsx(EnvironmentText, { source });
		const Icon = source.kind && {
			github: GitHubIcon,
			folder: Folder
		}[source.kind];
		return /* @__PURE__ */ jsx(Text, {
			icon: Icon && /* @__PURE__ */ jsx(Icon, {
				"aria-hidden": true,
				className: iconClass
			}),
			label: source.label,
			detail: source.detail
		});
	}
	// src/installed/InstalledList.tsx
	function status(row) {
		if (row.error) return "Needs attention";
		if (row.pending) return "Reload required";
		return row.running ? "Enabled" : "Disabled";
	}
	var versionColumn = "hidden @xl:table-cell";
	var sourceColumn = "hidden @3xl:table-cell";
	function InstalledRow({ columns, name, version, description, html = false, source, open, logo, badges, update, control }) {
		return /* @__PURE__ */ jsxs(TableRow, {
			className: "cursor-pointer",
			onClick: open,
			children: [
				/* @__PURE__ */ jsx(TableCell, {
					className: "py-2.5 pl-4",
					children: /* @__PURE__ */ jsxs("span", {
						className: "flex min-w-0 items-center gap-3",
						children: [logo, /* @__PURE__ */ jsxs("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "flex flex-wrap items-center gap-x-2 gap-y-1",
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											"aria-haspopup": "dialog",
											className: "-mx-1 min-w-0 cursor-pointer truncate rounded-sm px-1 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
											children: name
										}),
										html && /* @__PURE__ */ jsx(Badge, {
											size: "sm",
											variant: "outline",
											children: "HTML"
										}),
										badges
									]
								}),
								source.note && /* @__PURE__ */ jsx("span", {
									className: cn("block", columns.includes("source") && "@3xl:hidden"),
									children: /* @__PURE__ */ jsx(SourceText, { source: source.note })
								}),
								description && /* @__PURE__ */ jsx("span", {
									className: "block truncate text-muted-foreground",
									children: description
								})
							]
						})]
					})
				}),
				columns.includes("version") && /* @__PURE__ */ jsx(TableCell, {
					className: versionColumn + " text-muted-foreground",
					title: version,
					children: version?.replace(/^0\.0\.0-/, "")
				}),
				columns.includes("source") && /* @__PURE__ */ jsx(TableCell, {
					className: sourceColumn,
					children: /* @__PURE__ */ jsx(SourceText, { source: source.source })
				}),
				/* @__PURE__ */ jsx(TableCell, {
					className: "cursor-default",
					onClick: (event) => event.stopPropagation(),
					children: /* @__PURE__ */ jsxs("span", {
						className: "flex flex-wrap items-center justify-end gap-2",
						children: [update, control]
					})
				}),
				/* @__PURE__ */ jsx(TableCell, {
					"aria-hidden": true,
					className: "pr-4 pl-0",
					children: /* @__PURE__ */ jsx(ChevronRight, { className: "ml-auto size-4 text-muted-foreground" })
				})
			]
		});
	}
	function InstalledList({ columns, updates = [], manager, rows, disabled = false, open, review, renderLogo, renderSource, renderSwitch }) {
		const updateButton = (id, name) => {
			const offer = updates.find((item) => item.id === id);
			if (!offer) return null;
			const label = offer.included ? "Update available" : "Review update";
			return /* @__PURE__ */ jsx(Button, {
				size: "xs",
				variant: "outline",
				"aria-label": label + " · " + name,
				disabled,
				onClick: () => review(id),
				children: label
			});
		};
		return /* @__PURE__ */ jsx("div", {
			className: "@container overflow-hidden rounded-[inherit]",
			children: /* @__PURE__ */ jsxs(Table, {
				layout: "fixed",
				"aria-label": "Installed plugins",
				children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, {
					className: "hover:bg-transparent",
					children: [
						/* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: "pl-4",
							children: "Plugin"
						}),
						columns.includes("version") && /* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: versionColumn + " w-28",
							children: "Version"
						}),
						columns.includes("source") && /* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: sourceColumn + " w-52",
							children: "Source"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: cn("text-right", updates.length ? "w-34 @xl:w-44" : "w-16"),
							children: "Status"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							"aria-hidden": true,
							className: "w-9 pr-4 pl-0"
						})
					]
				}) }), /* @__PURE__ */ jsxs(TableBody, { children: [/* @__PURE__ */ jsx(InstalledRow, {
					columns,
					name: "Plugin Manager",
					version: manager.version,
					description: manager.description,
					source: manager.source,
					open: () => open("plugin-manager"),
					logo: manager.logo,
					badges: /* @__PURE__ */ jsxs(Fragment, { children: [
						manager.development === "running" && /* @__PURE__ */ jsx(Badge, {
							variant: "info",
							children: "Development"
						}),
						manager.development === "failed" && /* @__PURE__ */ jsx(Badge, {
							variant: "error",
							children: "Development failed"
						}),
						manager.staged && /* @__PURE__ */ jsx(Badge, {
							variant: "warning",
							children: "Reload required"
						})
					] }),
					update: !manager.staged && updateButton("plugin-manager", "Plugin Manager"),
					control: /* @__PURE__ */ jsx("span", {
						className: "sr-only",
						children: "Always on"
					})
				}), rows.map((row) => /* @__PURE__ */ jsx(InstalledRow, {
					columns,
					name: pluginDisplayName(row),
					version: row.version,
					description: row.description,
					html: row.format === "html",
					source: renderSource(row),
					open: () => open(row.id),
					logo: renderLogo(row),
					badges: /* @__PURE__ */ jsxs(Fragment, { children: [row.development && /* @__PURE__ */ jsx(Badge, {
						variant: "info",
						children: "Development"
					}), row.error || row.pending ? /* @__PURE__ */ jsx(Badge, {
						variant: row.error ? "error" : "warning",
						children: status(row)
					}) : row.failures && /* @__PURE__ */ jsx(Badge, {
						variant: "warning",
						title: "Failed during this session",
						children: "Failed"
					})] }),
					update: updateButton(row.id, pluginDisplayName(row)),
					control: renderSwitch(row)
				}, row.id))] })]
			})
		});
	}
	// src/shared/IconPicker.tsx
	/** A button that shows an icon and opens a menu to change it on this device. */
	function IconPicker({ installation, id, title, kind, pluginIcons, className, children }) {
		const [choosing, setChoosing] = useState(false);
		const upload = useRef(null);
		const choice = useViewIconChoice(installation, id);
		const fail = (error) => toastManager.add({
			type: "error",
			title: `Could not change the ${kind} for ${title}`,
			description: error instanceof Error ? error.message : String(error)
		});
		const save = (next) => {
			try {
				saveViewIconChoice(installation, id, next);
			} catch (error) {
				fail(error);
			}
		};
		const current = choice && (choice.kind === "lucide" || choice.kind === "emoji" || choice.kind === "monogram") ? choice : null;
		return /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsxs(Menu, { children: [/* @__PURE__ */ jsx(MenuTrigger, {
				render: /* @__PURE__ */ jsx(Button, {
					type: "button",
					variant: "outline",
					size: "icon-sm",
					className,
					"aria-label": `Change ${kind} for ${title}`,
					title: `Change ${kind}`
				}),
				children
			}), /* @__PURE__ */ jsxs(MenuPopup, {
				align: "start",
				children: [
					/* @__PURE__ */ jsxs(MenuItem, {
						onClick: () => setChoosing(true),
						children: [/* @__PURE__ */ jsx(Smile, { "aria-hidden": true }), "Choose icon…"]
					}),
					/* @__PURE__ */ jsxs(MenuItem, {
						onClick: () => upload.current?.click(),
						children: [/* @__PURE__ */ jsx(ImageUp, { "aria-hidden": true }), "Upload image…"]
					}),
					pluginIcons.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(MenuSeparator, {}), /* @__PURE__ */ jsxs(MenuGroup, { children: [/* @__PURE__ */ jsx(MenuGroupLabel, { children: "From this plugin" }), pluginIcons.map((item) => /* @__PURE__ */ jsxs(MenuItem, {
						onClick: () => save(item.choice),
						children: [item.artwork, item.label]
					}, item.label))] })] }),
					choice && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(MenuSeparator, {}), /* @__PURE__ */ jsxs(MenuItem, {
						onClick: () => save(null),
						children: [/* @__PURE__ */ jsx(RotateCcw, { "aria-hidden": true }), "Reset to default"]
					})] })
				]
			})] }),
			/* @__PURE__ */ jsx("input", {
				ref: upload,
				type: "file",
				hidden: true,
				accept: "image/png,image/jpeg,image/webp,image/svg+xml",
				"aria-label": `Upload the ${kind} for ${title}`,
				onChange: (event) => {
					const file = event.target.files?.[0];
					event.target.value = "";
					if (file) readIconImage(file).then((src) => save({
						kind: "image",
						src
					}), fail);
				}
			}),
			choosing && /* @__PURE__ */ jsx(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsx(IconPickerDialog, {
					current: current ?? {
						kind: "lucide",
						name: "blocks",
						color: "gray"
					},
					projectName: title,
					title: `Choose icon for ${title}`,
					open: true,
					onOpenChange: setChoosing,
					onSelect: save
				})
			})
		] });
	}
	// src/installed/LogoPicker.tsx
	/** The large logo on a plugin's page. `children` is the author's. */
	function LogoPicker({ id, title, children }) {
		const { catalog } = usePluginState();
		const views = usePluginViews(id);
		if (!catalog) return children;
		const seen = /* @__PURE__ */ new Set();
		const pluginIcons = [];
		for (const { id: view, title: label, icon } of views) {
			if (!icon || seen.has(icon)) continue;
			seen.add(icon);
			const choice = {
				kind: "view",
				view
			};
			pluginIcons.push({
				label,
				choice,
				artwork: /* @__PURE__ */ jsx(ChosenIcon, {
					pluginId: id,
					choice,
					className: "size-4",
					fallback: null
				})
			});
		}
		return /* @__PURE__ */ jsxs(IconPicker, {
			installation: catalog.installation,
			id,
			title,
			kind: "logo",
			pluginIcons,
			className: "relative size-16 shrink-0 rounded-xl sm:size-16",
			children: [/* @__PURE__ */ jsx(InstalledLogo, {
				id,
				className: "size-10 shrink-0",
				children
			}), /* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				className: "absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full border bg-background text-muted-foreground",
				children: /* @__PURE__ */ jsx(Pencil, { className: "size-3" })
			})]
		});
	}
	// src/installed/PluginDetails.tsx
	function formatOrigin(snapshot) {
		const origin = snapshot?.origin;
		if (!origin) return null;
		if (origin.kind === "environment") return origin.label + " · " + environmentDirectory(origin);
		if (origin.kind === "github") return "Original URL · " + origin.url + (origin.entry ? " (" + origin.entry + ")" : "");
		return `Local folder · ${origin.name}`;
	}
	function PluginDetails({ selected, clientSnapshot, inspectable, disabled }) {
		const origin = clientSnapshot?.origin;
		const original = selected.development ? pluginManagement.originalCopy(selected.id) : void 0;
		return /* @__PURE__ */ jsxs("div", {
			className: "mx-auto w-full max-w-3xl space-y-6",
			children: [
				selected.development && /* @__PURE__ */ jsxs("p", {
					role: "status",
					className: "rounded-lg border bg-muted/20 p-3 text-xs wrap-anywhere",
					children: [
						"Development mode is on. This page describes the copy from",
						" ",
						formatOrigin(clientSnapshot) ?? "the development folder",
						".",
						original && ` The original installation from ${formatOrigin(original) ?? original.source} is unchanged.`
					]
				}),
				/* @__PURE__ */ jsx(PluginOverview, {
					status: status(selected),
					logo: /* @__PURE__ */ jsx(LogoPicker, {
						id: selected.id,
						title: pluginDisplayName(selected),
						children: /* @__PURE__ */ jsx(PluginLogo, {
							item: selected,
							pkg: inspectable.pkg
						})
					}),
					item: selected,
					pkg: inspectable.pkg,
					origin,
					children: /* @__PURE__ */ jsx(PluginUses, { item: selected })
				}),
				inspectable.loading && /* @__PURE__ */ jsx("p", {
					role: "status",
					className: "text-sm text-muted-foreground",
					children: "Loading plugin details…"
				}),
				inspectable.error && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "text-destructive",
					children: "The plugin’s files couldn’t be read. Open Source to see the error."
				}),
				selected.failures && /* @__PURE__ */ jsxs("div", {
					className: "text-sm text-warning",
					role: "status",
					children: [/* @__PURE__ */ jsxs("p", { children: [
						"Failed during this session: ",
						selected.failures.join(", "),
						"."
					] }), /* @__PURE__ */ jsx("p", { children: "Reload the frontend to retry, or disable the plugin." })]
				}),
				selected.error && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive",
					children: selected.error
				}),
				selected.pending && /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: "Reload the frontend to apply this plugin change."
					}), /* @__PURE__ */ jsx(Button, {
						size: "sm",
						disabled,
						onClick: () => window.location.reload(),
						children: "Reload frontend"
					})]
				}),
				selected.format === "html" && /* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5 rounded-lg border bg-muted/20 p-4 text-sm",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-medium",
							children: "HTML view"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: "Open it from the right panel menu or add a sidebar shortcut in this plugin’s settings."
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "break-all text-xs text-muted-foreground",
							children: ["Requested API origins: ", selected.connect?.join(", ") || "None (offline)"]
						})
					]
				}),
				/* @__PURE__ */ jsxs(Collapsible, {
					defaultOpen: Boolean(selected.error || selected.pending),
					render: /* @__PURE__ */ jsx(SettingsGroup, {
						divided: false,
						className: "overflow-hidden"
					}),
					children: [/* @__PURE__ */ jsxs(CollapsibleTrigger, {
						className: "group/details flex min-h-11 w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none",
						children: [/* @__PURE__ */ jsx(ChevronRight, {
							"aria-hidden": true,
							className: "size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-aria-expanded/details:rotate-90 motion-reduce:transition-none"
						}), "Installation details"]
					}), /* @__PURE__ */ jsx(CollapsiblePanel, { children: /* @__PURE__ */ jsxs("dl", {
						className: "grid border-t border-border/50 p-4 grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-sm [&_dt]:text-muted-foreground",
						children: [
							/* @__PURE__ */ jsx("dt", { children: "ID" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono text-xs",
								children: selected.id
							}),
							/* @__PURE__ */ jsx("dt", { children: "Minimum frontend" }),
							/* @__PURE__ */ jsx("dd", { children: selected.minFrontendVersion }),
							/* @__PURE__ */ jsx("dt", { children: "Format" }),
							/* @__PURE__ */ jsx("dd", { children: selected.format === "html" ? "HTML view" : "JavaScript" }),
							/* @__PURE__ */ jsx("dt", { children: "Source" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: selected.source ? /* @__PURE__ */ jsx(PluginSourceText, { source: selected.source }) : "Local build"
							}),
							selected.repository && selected.repository !== selected.source && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Repository" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: /* @__PURE__ */ jsx(PluginSourceText, { source: selected.repository })
							})] }),
							formatOrigin(clientSnapshot) && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: selected.development ? "Development folder" : "Update source" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: formatOrigin(clientSnapshot)
							})] }),
							original && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Original source" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: formatOrigin(original) ?? original.source
							})] }),
							/* @__PURE__ */ jsx("dt", { children: selected.development ? "Development revision" : "Installed revision" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono text-xs",
								children: selected.revision
							}),
							selected.running && selected.running !== "source" && selected.running !== selected.revision && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Running" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono text-xs",
								children: selected.running
							})] })
						]
					}) })]
				}, `details-${selected.id}-${Boolean(selected.error || selected.pending)}`)
			]
		});
	}
	// src/views/buttonLayout.ts
	var placements = {
		composerActions: {
			key: "composer",
			title: "Message box",
			location: "message box"
		},
		chatHeader: {
			key: "chatHeader",
			title: "Chat header",
			location: "chat header"
		}
	};
	var ids = Array$1(String$1);
	var schema = Struct({
		order: ids,
		hidden: ids
	});
	var initial = {
		order: [],
		hidden: []
	};
	function useButtonLayout(spot) {
		const { catalog } = usePluginState();
		const [layout, save] = useLocalStorage(`frontend.plugins.${placements[spot].key}.${catalog.installation}`, initial, schema);
		return {
			visible: (id) => !layout.hidden.includes(id),
			order: layout.order,
			setVisible: (id, show) => save((current) => {
				const hidden = current.hidden.filter((item) => item !== id);
				return {
					...current,
					hidden: show ? hidden : [...hidden, id]
				};
			}),
			move: (items, id, target) => save((current) => {
				const order = [.../* @__PURE__ */ new Set([...current.order, ...items.map((item) => item.id)])];
				const to = order.indexOf(target);
				const from = order.indexOf(id);
				if (to < 0 || from < 0 || from === to) return current;
				order.splice(from, 1);
				order.splice(to, 0, id);
				return {
					...current,
					order
				};
			})
		};
	}
	// src/shared/PluginAppearanceRows.tsx
	function PluginAppearanceRows({ plugin }) {
		const plugins = usePlugins();
		const toggles = appearanceToggles(plugin ? [plugin] : plugins);
		const [values, setValues] = useAppearancePreferences();
		return /* @__PURE__ */ jsx(Fragment, { children: toggles.map(({ id, title, description }) => {
			const checked = values[id] === true;
			const update = (enabled) => setValues((current) => ({
				...current,
				[id]: enabled
			}));
			const control = /* @__PURE__ */ jsx(Switch, {
				"aria-label": title,
				checked,
				onCheckedChange: update
			});
			if (plugin) return /* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-4 text-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ jsx("p", {
						className: "font-medium",
						children: title
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: description
					})]
				}), control]
			}, id);
			return /* @__PURE__ */ jsx(SettingsRow, {
				id,
				title,
				description,
				devicePreference: true,
				resetAction: checked ? /* @__PURE__ */ jsx(SettingResetButton, {
					ariaLabel: `Reset ${title}`,
					onClick: () => update(false)
				}) : null,
				control
			}, id);
		}) });
	}
	// src/views/ViewIconPicker.tsx
	/** The plugin's other artwork: its logo, and each different icon its other views use. */
	function usePluginIcons(id) {
		const pluginId = surfacePluginId(id);
		const row = usePluginState().rows.find((item) => item.id === pluginId);
		const views = usePluginViews(pluginId);
		const own = views.find((view) => view.id === id.split("/")[1])?.icon;
		const seen = /* @__PURE__ */ new Set([own]);
		const icons = [];
		if (own && row?.icon) icons.push({
			label: "Plugin logo",
			choice: { kind: "logo" }
		});
		for (const { id: view, title, icon } of views) {
			if (!icon || seen.has(icon)) continue;
			seen.add(icon);
			icons.push({
				label: title,
				choice: {
					kind: "view",
					view
				}
			});
		}
		return icons.map((icon) => ({
			...icon,
			artwork: /* @__PURE__ */ jsx(ViewIconArtwork, {
				id,
				choice: icon.choice
			})
		}));
	}
	function ViewIconPicker({ installation, id, title }) {
		return /* @__PURE__ */ jsx(IconPicker, {
			installation,
			id,
			title,
			kind: "icon",
			pluginIcons: usePluginIcons(id),
			children: /* @__PURE__ */ jsx(ViewIcon, { id })
		});
	}
	// src/views/ViewControls.tsx
	var destinations = [{
		value: "panel",
		label: "Right panel"
	}, {
		value: "dialog",
		label: "Dialog"
	}];
	var hasPanel = ({ view }) => view.places.includes("panel");
	var hasChoice = ({ view }) => view.places.length > 1;
	function Unsupported() {
		return /* @__PURE__ */ jsxs("span", {
			className: "text-muted-foreground/60",
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				children: "–"
			}), /* @__PURE__ */ jsx("span", {
				className: "sr-only",
				children: "Not supported"
			})]
		});
	}
	/** Columns appear only when at least one view supports them. */
	function ViewControls({ rows }) {
		const panel = rows.some(hasPanel);
		const opens = rows.some(hasChoice);
		const details = rows.some((row) => row.threadDetails);
		return /* @__PURE__ */ jsx("div", {
			style: { "--table-min-width": `${16 + (panel ? 6 : 0) + (opens ? 9 : 0) + (details ? 7 : 0)}rem` },
			children: /* @__PURE__ */ jsxs(Table, {
				layout: "fixed",
				"aria-label": "Views",
				children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, {
					className: "hover:bg-transparent",
					children: [
						/* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							children: "View"
						}),
						/* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: "w-24 text-center",
							children: "Left sidebar"
						}),
						opens && /* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: "w-36",
							children: "Open by default in"
						}),
						panel && /* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: "w-24 text-center",
							children: "Right panel"
						}),
						details && /* @__PURE__ */ jsx(TableHead, {
							scope: "col",
							className: "w-28 text-center",
							children: "Thread details"
						})
					]
				}) }), /* @__PURE__ */ jsx(TableBody, { children: rows.map((row) => {
					const { title } = row.view;
					return /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("span", {
							className: "flex min-w-0 items-center gap-2",
							children: [row.iconPicker, /* @__PURE__ */ jsx("span", {
								className: "truncate text-sm font-medium",
								title,
								children: title
							})]
						}) }),
						/* @__PURE__ */ jsx(TableCell, {
							className: "text-center",
							children: /* @__PURE__ */ jsx(Checkbox, {
								"aria-label": `Show ${title} in the left sidebar`,
								className: "align-middle",
								checked: row.sidebar,
								onCheckedChange: (checked) => row.update({ sidebar: checked })
							})
						}),
						opens && /* @__PURE__ */ jsx(TableCell, { children: hasChoice(row) ? /* @__PURE__ */ jsxs(Select, {
							items: destinations,
							value: row.sidebarOpens,
							disabled: !row.sidebar,
							onValueChange: (next) => next && row.update({ sidebarOpens: next }),
							children: [/* @__PURE__ */ jsx(SelectTrigger, {
								size: "xs",
								className: "min-w-0",
								"aria-label": `Open ${title} from the left sidebar by default in`,
								children: /* @__PURE__ */ jsx(SelectValue, {})
							}), /* @__PURE__ */ jsx(SelectPopup, { children: destinations.map(({ value, label }) => /* @__PURE__ */ jsx(SelectItem, {
								value,
								children: label
							}, value)) })]
						}) : /* @__PURE__ */ jsx(Unsupported, {}) }),
						panel && /* @__PURE__ */ jsx(TableCell, {
							className: "text-center",
							children: hasPanel(row) ? /* @__PURE__ */ jsx(Checkbox, {
								"aria-label": `Show ${title} in the right panel menu`,
								className: "align-middle",
								checked: row.panel,
								onCheckedChange: (checked) => row.update({ panel: checked })
							}) : /* @__PURE__ */ jsx(Unsupported, {})
						}),
						details && /* @__PURE__ */ jsx(TableCell, {
							className: "text-center",
							children: row.threadDetails ? /* @__PURE__ */ jsx(Checkbox, {
								"aria-label": `Show ${title} in Thread details`,
								className: "align-middle",
								checked: row.threadDetails.checked,
								onCheckedChange: row.threadDetails.change
							}) : /* @__PURE__ */ jsx(Unsupported, {})
						})
					] }, row.id);
				}) })]
			})
		});
	}
	// src/views/ViewSettings.tsx
	function ViewSettings({ plugin }) {
		const { catalog } = usePluginState();
		const details = useThreadDetailChoices();
		const [choices, set] = useViewChoices();
		const rows = viewOptions(plugin, choices).map(({ id, view, panel, sidebar, sidebarOpens }) => ({
			id,
			view,
			panel,
			sidebar,
			sidebarOpens,
			iconPicker: catalog && /* @__PURE__ */ jsx(ViewIconPicker, {
				installation: catalog.installation,
				id,
				title: view.title
			}),
			threadDetails: "ThreadDetails" in view && view.ThreadDetails ? {
				checked: details[id] === true,
				change: (checked) => setThreadDetail(id, checked)
			} : void 0,
			update: (patch) => set((current) => ({
				...current,
				[id]: {
					...current[id],
					...patch
				}
			}))
		}));
		return /* @__PURE__ */ jsx(ViewControls, { rows });
	}
	// src/installed/PluginSettings.tsx
	function PluginSettings({ selected, clientSnapshot, disabled, run, requestRemoval, setTask, draft, onDraft }) {
		const plugins = usePlugins();
		const active = runningPlugin(selected, plugins);
		const SettingsPanel = active?.SettingsPanel;
		const prepare = (action) => setTask({
			title: `${action} ${pluginDisplayName(selected)}`,
			message: `In this T3 frontend checkout, follow AGENTS.md for plugins. ${action} the ${selected.id} plugin. Inspect local changes first. Preserve edits, do not activate code, and report the resulting revision for review.\n\n` + (action === "Customize" ? "Ask if the changes aren’t clear.\n\nChanges I want:\n" : "")
		});
		const origin = clientSnapshot?.origin;
		const development = useDevelopmentControls(selected);
		const developing = development.state !== "off";
		return /* @__PURE__ */ jsxs("div", {
			className: "mx-auto w-full max-w-3xl space-y-4",
			children: [
				active && /* @__PURE__ */ jsx(PluginBoundary, {
					pluginId: selected.id,
					part: "Plugin settings",
					fallback: /* @__PURE__ */ jsx("p", {
						role: "alert",
						children: "Could not load plugin settings."
					}),
					children: /* @__PURE__ */ jsxs(Suspense, {
						fallback: /* @__PURE__ */ jsx("p", {
							role: "status",
							children: "Loading settings…"
						}),
						children: [
							SettingsPanel && /* @__PURE__ */ jsxs("section", {
								className: "space-y-3 rounded-lg border p-4",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "text-sm font-medium",
									children: "Preferences"
								}), /* @__PURE__ */ jsx(SettingsPanel, {})]
							}),
							Boolean(pluginViews(active).length) && /* @__PURE__ */ jsxs("section", {
								className: "space-y-3 rounded-lg border p-4",
								children: [
									/* @__PURE__ */ jsx("h3", {
										className: "text-sm font-medium",
										children: "Views"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs text-muted-foreground",
										children: "Choose how to access each view."
									}),
									/* @__PURE__ */ jsx(ViewSettings, { plugin: active })
								]
							}),
							Object.keys(placements).map((spot) => /* @__PURE__ */ jsx(ButtonSettings, {
								spot,
								plugin: active
							}, spot)),
							Boolean(active.contribute?.appearanceToggles?.length) && /* @__PURE__ */ jsxs("section", {
								className: "space-y-3 rounded-lg border p-4",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "text-sm font-medium",
									children: "Appearance"
								}), /* @__PURE__ */ jsx(PluginAppearanceRows, { plugin: active })]
							})
						]
					})
				}, `settings-${active.id}`),
				selected.clientInstalled && origin && origin.kind !== "folder" && !developing && clientSnapshot?.source !== clientEditSource && /* @__PURE__ */ jsx(IncludeInUpdates, {
					row: selected,
					disabled,
					run
				}),
				selected.clientInstalled && /* @__PURE__ */ jsx(DevelopmentSetting, {
					id: selected.id,
					name: pluginDisplayName(selected),
					development,
					draft,
					onDraft,
					disabled,
					run,
					setTask
				}, selected.id),
				!developing && origin?.kind === "environment" && /* @__PURE__ */ jsx(CustomizeWithAgent, {
					id: selected.id,
					name: pluginDisplayName(selected),
					origin,
					disabled,
					setTask
				}),
				!selected.clientInstalled && /* @__PURE__ */ jsxs("div", {
					className: "space-y-2 border-t border-border/50 pt-4",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-medium",
						children: "Manage with an agent"
					}), /* @__PURE__ */ jsx("div", {
						className: "flex flex-wrap gap-2",
						children: [
							"Customize",
							"Update",
							"Uninstall"
						].map((action) => /* @__PURE__ */ jsxs(Button, {
							variant: action === "Uninstall" ? "destructive-outline" : "outline",
							size: "sm",
							disabled,
							onClick: () => prepare(action),
							children: [action, "…"]
						}, action))
					})]
				}),
				selected.clientInstalled && clientSnapshot && /* @__PURE__ */ jsxs("div", {
					className: "space-y-3 border-t border-border/50 pt-4",
					children: [!origin && /* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: "Reinstall once from Install plugin to record its update source and enable update checks here."
					}), /* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "destructive-outline",
						disabled,
						onClick: () => requestRemoval(selected.id, pluginDisplayName(selected), listUses(selected)?.includes("saves-on-device")),
						children: "Uninstall plugin"
					})]
				})
			]
		});
	}
	function ButtonSettings({ spot, plugin }) {
		const layout = useButtonLayout(spot);
		const actions = plugin.contribute?.[spot];
		if (!actions?.length) return null;
		const { title, location } = placements[spot];
		return /* @__PURE__ */ jsxs("section", {
			className: "space-y-3 rounded-lg border p-4",
			children: [/* @__PURE__ */ jsx("h3", {
				className: "text-sm font-medium",
				children: title
			}), actions.map(({ id }) => {
				const key = `${plugin.id}.${id}`;
				return /* @__PURE__ */ jsxs("label", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ jsx(Checkbox, {
						checked: layout.visible(key),
						onCheckedChange: (checked) => layout.setVisible(key, checked)
					}), actions.length === 1 ? `Show button in ${location}` : `Show ${id} in ${location}`]
				}, key);
			})]
		});
	}
	// src/installed/PluginSource.tsx
	function PluginSource({ item, snapshot, inspectable, note, ...editor }) {
		if (inspectable.loading) return /* @__PURE__ */ jsxs("div", {
			role: "status",
			className: "flex flex-1 items-center justify-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ jsx(Spinner, {
				"aria-hidden": true,
				className: "size-4"
			}), "Loading plugin files…"]
		});
		if (inspectable.error) return /* @__PURE__ */ jsx("p", {
			role: "alert",
			className: "text-destructive wrap-anywhere",
			children: inspectable.error
		});
		if (!inspectable.pkg?.files.length) return /* @__PURE__ */ jsx("p", {
			className: "text-muted-foreground",
			children: "No source files are available for this plugin."
		});
		return /* @__PURE__ */ jsxs(Fragment, { children: [note && /* @__PURE__ */ jsx("p", {
			className: "mb-3 text-xs text-muted-foreground",
			children: note
		}), /* @__PURE__ */ jsx(PluginSourceFiles, {
			item,
			snapshot,
			root: item.id,
			files: inspectable.pkg.files,
			...editor
		})] });
	}
	// src/installed/pluginSource.ts
	var latestChanges = "latest changes";
	function folder(origin) {
		return {
			kind: "environment",
			environmentId: origin.environmentId,
			label: origin.label,
			detail: environmentDirectory(origin)
		};
	}
	function repository(url) {
		return {
			kind: URL.parse(url)?.hostname === "github.com" ? "github" : void 0,
			label: formatSourceUrlLabel(url),
			detail: url
		};
	}
	/** `note` is set when a plugin doesn't come from our catalog's releases. */
	function pluginSource(row, snapshot, libraries) {
		const unusual = (source) => ({
			source,
			note: source
		});
		if (snapshot?.source === clientEditSource) return unusual({ label: "Edited on this device" });
		const origin = snapshot?.origin;
		if (origin?.kind === "environment") return row.development ? { source: folder(origin) } : unusual(folder(origin));
		if (origin?.kind === "github") {
			const latest = followsLatest(libraries, origin);
			const name = formatSourceUrlLabel(origin.url);
			const source = {
				kind: "github",
				label: latest ? `${name} · ${latestChanges}` : name,
				detail: origin.url
			};
			if (libraryId({
				name: "",
				origin
			}) !== libraryId(defaultLibrary)) return unusual(source);
			return {
				source,
				note: latest ? { label: latestChanges } : void 0
			};
		}
		if (origin?.kind === "folder") return unusual({
			kind: "folder",
			label: origin.name
		});
		const url = pluginSourceWebUrl(row);
		return unusual(url ? repository(url) : { label: "Local build" });
	}
	function managerSource({ development, builtIn, source }, libraries) {
		if (development.origin && !development.fallback) return { source: folder(development.origin) };
		return {
			source: builtIn ? {
				label: "Built-in",
				detail: "Included with this frontend"
			} : repository(source),
			note: development.state === "off" && followsLatest(libraries, defaultLibrary.origin) ? { label: latestChanges } : void 0
		};
	}
	/** The combined check can't read these, so the result must not claim they are up to date. */
	function skipsUpdateCheck(row, snapshot, connected) {
		if (!row.clientInstalled || row.development) return false;
		const origin = snapshot?.origin;
		return !!row.pending || !origin || origin.kind === "folder" || snapshot.source === clientEditSource || origin.kind === "environment" && !connected.includes(origin.environmentId);
	}
	// src/installed/useInspectablePackage.ts
	function useInspectablePackage(row) {
		const [loaded, setLoaded] = useState();
		const key = row ? `${row.id}:${row.revision}:${row.clientInstalled ? "client" : "checkout"}` : "";
		useEffect(() => {
			if (!row) return;
			let active = true;
			pluginManagement.read(row.id).then((pkg) => {
				if (active) setLoaded({
					key,
					pkg
				});
			}).catch((cause) => {
				if (active) setLoaded({
					key,
					pkg: null,
					error: cause instanceof Error ? cause.message : String(cause)
				});
			});
			return () => {
				active = false;
			};
		}, [key, row]);
		if (!row) return {
			loading: false,
			pkg: null,
			error: void 0
		};
		if (loaded?.key !== key) return {
			loading: true,
			pkg: null,
			error: void 0
		};
		return {
			loading: false,
			pkg: loaded.pkg,
			error: loaded.error
		};
	}
	// src/settings/ManagerDetails.tsx
	function ManagerDetails({ manager }) {
		const { origin, state } = manager.development;
		return /* @__PURE__ */ jsxs("div", {
			className: manager.review ? "space-y-4" : "mx-auto w-full max-w-3xl space-y-4",
			children: [
				!manager.review && /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsx(LogoPicker, {
								id: "plugin-manager",
								title: "Plugin Manager",
								children: /* @__PURE__ */ jsx(Settings, {
									"aria-hidden": true,
									className: "size-10 text-muted-foreground"
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "ml-2 text-lg font-semibold",
								children: "Plugin Manager"
							}),
							manager.builtIn && /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "outline",
								children: "Built-in"
							}),
							state !== "off" && /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "secondary",
								children: "Development"
							})
						]
					}),
					/* @__PURE__ */ jsxs("p", { children: [manager.description, " Plugin Manager is required and always enabled."] }),
					/* @__PURE__ */ jsxs("dl", {
						className: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-2",
						children: [
							/* @__PURE__ */ jsx("dt", {
								className: "text-muted-foreground",
								children: "Version"
							}),
							/* @__PURE__ */ jsx("dd", { children: manager.version }),
							/* @__PURE__ */ jsx("dt", {
								className: "text-muted-foreground",
								children: manager.builtIn ? "Update source" : "Source"
							}),
							/* @__PURE__ */ jsx("dd", {
								className: "min-w-0",
								children: /* @__PURE__ */ jsx(PluginSourceText, { source: manager.source })
							}),
							origin && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", {
								className: "text-muted-foreground",
								children: "Development folder"
							}), /* @__PURE__ */ jsxs("dd", {
								className: "min-w-0 break-all",
								children: [
									origin.label,
									" · ",
									environmentDirectory(origin)
								]
							})] })
						]
					})
				] }),
				manager.error && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "text-destructive",
					children: manager.error
				}),
				manager.notice && /* @__PURE__ */ jsx("p", {
					role: "status",
					children: manager.notice
				}),
				manager.review,
				!manager.review && /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap items-center gap-2",
					children: manager.recovery
				})
			]
		});
	}
	// src/settings/ManagerSettings.tsx
	function ManagerSettings({ installation }) {
		const [libraries, setLibraries] = useState(() => libraryList(installation));
		const off = usePluginUpdatesOff();
		const [automatic, setAutomatic] = useAutomaticChecks(installation);
		const [included, setIncluded] = useIncludeManager(installation);
		const [error, setError] = useState("");
		return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(SettingsSection, {
			title: "Preferences",
			children: [
				/* @__PURE__ */ jsx(SettingsRow, {
					title: "Check for plugin updates automatically",
					description: off ? "Updates are disabled by your organization." : "Check Plugin Manager, GitHub plugins and connected environments hourly. Use the sidebar update button to review available updates.",
					control: /* @__PURE__ */ jsx(Switch, {
						"aria-label": "Check for plugin updates automatically",
						checked: !off && automatic,
						disabled: off,
						onCheckedChange: setAutomatic
					})
				}),
				/* @__PURE__ */ jsx(SettingsRow, {
					title: "Include Plugin Manager in Update everything",
					description: "Update it when you confirm Update everything in the sidebar, without reviewing the changes first.",
					control: /* @__PURE__ */ jsx(Switch, {
						"aria-label": "Include Plugin Manager in Update everything",
						checked: !off && included,
						disabled: off,
						onCheckedChange: setIncluded
					})
				}),
				!libraries.error && /* @__PURE__ */ jsx(SettingsRow, {
					title: "Default catalog",
					description: "Choose what Browse shows when you open Install plugin.",
					control: /* @__PURE__ */ jsx(CatalogSelect, {
						label: "Default catalog",
						libraries: libraries.items,
						value: defaultCatalog(installation, libraries.items),
						onChange: (id) => {
							try {
								setDefaultCatalog(installation, id);
								setLibraries(libraryList(installation));
								setError("");
							} catch (cause) {
								setError(String(cause));
							}
						}
					})
				}),
				error && /* @__PURE__ */ jsx("p", {
					className: "px-4 py-2 text-destructive",
					role: "alert",
					children: error
				})
			]
		}), /* @__PURE__ */ jsx(PluginSources, {
			installation,
			libraries: libraries.items,
			readError: libraries.error,
			onChange: (items) => {
				setLibraries({
					items,
					error: ""
				});
				setError("");
			}
		})] });
	}
	// src/settings/ManagerSource.tsx
	function describeFiles({ builtIn, development }) {
		if (development.origin && !development.fallback) return "These are the built files running now, saved from your development folder.";
		const change = " To change Plugin Manager, use Development mode in Settings.";
		if (builtIn) return "These are the built files running now. They came with this frontend. The Update source link in Overview may show a newer version." + change;
		return "These are the built files running now, from the update you installed. The GitHub link opens the code they were built from." + change;
	}
	/**
	* Shows the running copy. It is view-only because the frontend accepts only official releases and
	* development folders, and a bad edit could break the controls that restore the built-in copy.
	*/
	function ManagerSource({ manager }) {
		const { active, builtIn } = manager;
		const pkg = useMemo(() => preparedToPackage(active), [active]);
		return /* @__PURE__ */ jsx(PluginSource, {
			item: active.item,
			snapshot: builtIn ? void 0 : active.snapshot,
			inspectable: {
				loading: false,
				pkg,
				error: void 0
			},
			note: describeFiles(manager)
		});
	}
	// src/shared/PluginDialog.tsx
	var sections = [
		["Overview", LayoutGrid],
		["Settings", Settings],
		["Source", Code]
	];
	function PluginDialog({ open, name, description, icon, locked, tab, onTab, onBack, step, development, confirming, actions, onClose, children }) {
		const title = confirming ? `Enable ${name}?` : name;
		return /* @__PURE__ */ jsx(Dialog, {
			open,
			onOpenChange: (value) => {
				if (!value && !locked) onClose();
			},
			children: /* @__PURE__ */ jsx(ToolDetailPopup, { children: /* @__PURE__ */ jsxs("div", {
				className: "flex min-h-0 flex-1 flex-col bg-background text-sm md:flex-row",
				children: [tab && /* @__PURE__ */ jsx(DialogSidebar, {
					title: name,
					icon,
					description,
					children: /* @__PURE__ */ jsx("nav", {
						"aria-label": "Plugin section",
						className: "flex flex-wrap gap-1 px-3 md:flex-col md:flex-nowrap",
						children: sections.map(([label, Icon]) => /* @__PURE__ */ jsx(DialogNavItem, {
							active: tab === label,
							icon: /* @__PURE__ */ jsx(Icon, { "aria-hidden": true }),
							label,
							disabled: locked,
							onSelect: () => onTab(label)
						}, label))
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex min-h-0 min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ jsxs("header", {
						className: "flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b ps-4 pe-2",
						children: [
							tab ? /* @__PURE__ */ jsx("h2", {
								className: "min-w-0 flex-1 font-medium",
								children: tab
							}) : /* @__PURE__ */ jsxs(Fragment, { children: [
								/* @__PURE__ */ jsx(DialogTitle, {
									className: "sr-only",
									children: onBack ? `${step}: ${name}` : title
								}),
								/* @__PURE__ */ jsx(DialogDescription, {
									className: "sr-only",
									children: description
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex min-w-0 flex-1 items-center gap-2",
									children: [icon, /* @__PURE__ */ jsxs(WorkspaceBreadcrumb, {
										ariaLabel: "Plugin breadcrumb",
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
											current: !onBack,
											className: "shrink",
											children: onBack ? /* @__PURE__ */ jsx("button", {
												type: "button",
												className: "cursor-pointer truncate hover:text-foreground hover:underline",
												disabled: locked,
												onClick: onBack,
												children: name
											}) : /* @__PURE__ */ jsx(WorkspaceBreadcrumbText, { children: title })
										}), onBack && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(WorkspaceBreadcrumbSeparator, {}), /* @__PURE__ */ jsx(WorkspaceBreadcrumbItem, {
											current: true,
											children: step
										})] })]
									})]
								})
							] }),
							development && /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "secondary",
								children: "Development"
							}),
							actions,
							/* @__PURE__ */ jsx("div", {
								className: "flex h-11 shrink-0 items-center",
								children: !locked && /* @__PURE__ */ jsx(AppRouteModalClose, {})
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "scrollbar-gutter-both flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-5 md:px-8 md:py-6",
						children
					}, tab ?? (onBack ? "update" : title))]
				})]
			}) })
		});
	}
	// src/updates/UpdateButton.tsx
	function UpdateButton({ name, disabled, checking, label, hint = label, Icon = RefreshCw, onClick }) {
		return /* @__PURE__ */ jsxs(Tooltip, { children: [/* @__PURE__ */ jsx(TooltipTrigger, {
			render: /* @__PURE__ */ jsx("span", { className: "inline-flex" }),
			children: /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				variant: "outline",
				"aria-label": hint + " · " + name,
				disabled,
				onClick,
				children: [/* @__PURE__ */ jsx(Icon, {
					"aria-hidden": true,
					className: checking ? "motion-safe:animate-spin" : void 0
				}), /* @__PURE__ */ jsx("span", {
					className: "hidden sm:inline",
					children: label
				})]
			})
		}), /* @__PURE__ */ jsx(TooltipPopup, {
			side: "top",
			children: hint
		})] });
	}
	function PluginUpdateButton({ row, disabled, checking, onCheck }) {
		const input = useRef(null);
		const origin = row.clientInstalled ? pluginManagement.installedCopy(row.id)?.origin : void 0;
		const remote = origin?.kind === "environment" ? origin : null;
		const connected = useEnvironmentConnectedWithConfig(remote?.environmentId ?? null);
		if (!origin || row.development) return null;
		const folder = origin.kind === "folder";
		const label = checking ? "Checking…" : folder ? "Update from folder…" : "Check for updates";
		const offline = remote && !connected;
		const hint = offline ? `Reconnect to ${remote.label} to check for updates` : label;
		const Icon = folder && !checking ? FolderOpen : RefreshCw;
		return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(UpdateButton, {
			name: pluginDisplayName(row),
			disabled: disabled || !!offline,
			checking,
			label,
			hint,
			Icon,
			onClick: () => folder ? input.current?.click() : onCheck()
		}), folder && /* @__PURE__ */ jsx("input", {
			type: "file",
			hidden: true,
			multiple: true,
			ref: input,
			webkitdirectory: "",
			onChange: (event) => {
				const files = Array.from(event.currentTarget.files ?? []);
				event.currentTarget.value = "";
				if (files.length) onCheck(files);
			}
		})] });
	}
	// src/updates/UpdateReview.tsx
	function UpdateReview({ selected, pendingUpdate, clientSnapshot, disabled, saving, applyPendingUpdate, resetUpdateState }) {
		const incompatibleUpdate = pluginCompatibilityError(pendingUpdate.item);
		const transfer = ownerChange(clientSnapshot.origin, pendingUpdate.snapshot.origin);
		const connectChanged = JSON.stringify(selected.connect ?? []) !== JSON.stringify(pendingUpdate.item.connect ?? []);
		return /* @__PURE__ */ jsx(PluginReviewLayout, {
			preview: /* @__PURE__ */ jsx(PackageComparison, {
				current: clientSnapshot,
				currentFormat: selected.format,
				next: pendingUpdate
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ jsxs("h3", {
							className: "font-medium",
							children: ["Update ", pluginDisplayName(selected)]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-1.5",
							children: [(selected.version || pendingUpdate.item.version) && /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "outline",
								children: selected.version && pendingUpdate.item.version && selected.version !== pendingUpdate.item.version ? `v${selected.version} → v${pendingUpdate.item.version}` : `v${pendingUpdate.item.version ?? selected.version}`
							}), /* @__PURE__ */ jsx(Badge, {
								size: "sm",
								variant: "outline",
								children: pendingUpdate.item.format === "html" ? "HTML view" : "JavaScript"
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg border bg-muted/20 p-3 text-xs [&_dt]:text-muted-foreground",
						children: [
							/* @__PURE__ */ jsx("dt", { children: "Current" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono",
								children: selected.revision.slice(0, 12)
							}),
							/* @__PURE__ */ jsx("dt", { children: "Incoming" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all font-mono",
								children: pendingUpdate.item.revision.slice(0, 12)
							}),
							/* @__PURE__ */ jsx("dt", { children: "Source" }),
							/* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: pendingUpdate.item.source ? /* @__PURE__ */ jsx(PluginSourceText, { source: pendingUpdate.item.source }) : null
							}),
							pendingUpdate.item.repository && pendingUpdate.item.repository !== pendingUpdate.item.source && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "Repository" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: /* @__PURE__ */ jsx(PluginSourceText, { source: pendingUpdate.item.repository })
							})] }),
							pendingUpdate.item.format === "html" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("dt", { children: "API origins" }), /* @__PURE__ */ jsx("dd", {
								className: "break-all",
								children: pendingUpdate.item.connect?.join(", ") || "None (offline)"
							})] })
						]
					}),
					transfer && /* @__PURE__ */ jsxs("p", {
						role: "alert",
						children: [transfer, " Review the new owner before trusting this update."]
					}),
					connectChanged && /* @__PURE__ */ jsxs("p", {
						role: "alert",
						className: "rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning-foreground",
						children: [
							"Requested API origins changed from ",
							selected.connect?.join(", ") || "None (offline)",
							" to",
							" ",
							pendingUpdate.item.connect?.join(", ") || "None (offline)",
							"."
						]
					}),
					/* @__PURE__ */ jsx(PluginUses, {
						item: pendingUpdate.item,
						previous: selected
					}),
					incompatibleUpdate && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: incompatibleUpdate
					}),
					/* @__PURE__ */ jsx("p", {
						className: "rounded-lg border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground",
						children: !selected.enabled ? "This plugin is off and stays off after the update. You can review it again when you turn it on." : pendingUpdate.item.format === "html" ? "HTML views reload immediately on update. Review the diff before applying." : "JavaScript updates run with full frontend privileges. Review every changed line before applying."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ jsx(ApproveInstall, {
							prepared: pendingUpdate,
							current: selected,
							baseRevision: pendingUpdate.baseRevision,
							disabled: disabled || !!incompatibleUpdate,
							run: applyPendingUpdate,
							label: saving ? "Updating…" : "Apply update"
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "ghost",
							disabled: saving,
							onClick: resetUpdateState,
							children: "Cancel"
						})]
					})
				]
			})
		});
	}
	// src/PluginsPanel.tsx
	var managerLogo = /* @__PURE__ */ jsx(InstalledLogo, {
		id: "plugin-manager",
		children: /* @__PURE__ */ jsx(Settings, {
			"aria-hidden": true,
			className: "size-5 shrink-0 text-muted-foreground"
		})
	});
	var installedLogo = (row) => /* @__PURE__ */ jsx(InstalledLogo, {
		id: row.id,
		children: /* @__PURE__ */ jsx(PluginLogo, { row })
	});
	function canToggle(row) {
		return row.enabled || !pluginCompatibilityError(row);
	}
	function PluginsPanel({ manager }) {
		const { updates: offers, failures, managerNotice } = useAvailableUpdates();
		const updatesOff = usePluginUpdatesOff();
		const { rows, busy, catalog, error, rejected } = usePluginState();
		const libraries = libraryList(catalog?.installation).items;
		const managerDeveloping = manager.development.state !== "off";
		const connected = useConnectedEnvironmentIds();
		const optional = useColumns();
		const canOffer = ({ id }) => id === "plugin-manager" ? !managerDeveloping : !rows.some((row) => row.id === id && row.development);
		const updates = offers.filter(canOffer);
		const [removal, setRemoval] = useState(null);
		const [panel, setPanel] = useState(null);
		const selected = panel && typeof panel === "object" ? rows.find((row) => row.id === panel.id) : void 0;
		const confirming = selected && !selected.enabled && typeof panel === "object" && panel?.confirmRevision === selected.revision;
		const [editingSource, setEditingSource] = useState(false);
		const [detailTab, setDetailTab] = useState("Overview");
		const [pendingUpdate, setPendingUpdate] = useState(null);
		const [checkingUpdate, setCheckingUpdate] = useState(null);
		const [checkingAll, setCheckingAll] = useState(false);
		const updateController = useRef(null);
		const resetUpdateState = () => {
			updateController.current?.abort();
			setCheckingUpdate(null);
			setPendingUpdate(null);
		};
		const show = (next) => {
			setFailure("");
			setTask(null);
			setDraft(null);
			setDetailTab("Overview");
			resetUpdateState();
			setPanel(next);
			manager.clearTarget();
		};
		const [seenTarget, setSeenTarget] = useState();
		if (manager.target !== seenTarget) {
			setSeenTarget(manager.target);
			if (manager.target && !panel) {
				setPanel({ id: manager.target });
				setDetailTab("Settings");
			}
		}
		const [failure, setFailure] = useState("");
		const [task, setTask] = useState(null);
		const [openDraft, setDraft] = useState(null);
		const developing = panel === "manager" ? managerDeveloping : Boolean(selected?.development);
		const draft = developing === !!openDraft?.changing ? openDraft : null;
		const [saving, setSaving] = useState(false);
		const inspectable = useInspectablePackage(selected);
		const clientSnapshot = selected?.clientInstalled ? pluginManagement.installedCopy(selected.id) : void 0;
		useEffect(() => () => updateController.current?.abort(), []);
		const run = async (action) => {
			setSaving(true);
			setFailure("");
			try {
				await action();
			} catch (e) {
				setFailure(e instanceof Error ? e.message : String(e));
			} finally {
				setSaving(false);
			}
		};
		const disabled = busy || saving || checkingUpdate !== null;
		const requestRemoval = (id, name, savesData = false) => {
			setFailure("");
			setRemoval({
				id,
				name,
				savesData,
				current: rows.find((row) => row.id === id)
			});
		};
		const confirmRemoval = async () => {
			if (!removal || disabled) return;
			await run(async () => {
				await pluginManagement.remove(removal.id, removal.current);
				toastManager.add({
					type: "success",
					title: `Uninstalled ${removal.name}`
				});
				setRemoval(null);
				show(null);
			});
		};
		const requestToggle = (row) => {
			if (!row.enabled) show({
				id: row.id,
				confirmRevision: row.revision
			});
			else run(() => pluginManagement.toggle(row));
		};
		const renderSwitch = (row) => /* @__PURE__ */ jsx(Switch, {
			"aria-label": pluginDisplayName(row) + " plugin",
			checked: row.enabled,
			disabled: disabled || editingSource || !canToggle(row),
			onCheckedChange: () => requestToggle(row)
		});
		const startUpdateReview = (row, prepared) => {
			if (!panel) setPanel({ id: row.id });
			setFailure("");
			setPendingUpdate({
				...prepared,
				baseRevision: row.revision
			});
		};
		useDevelopmentReview(panel === "manager" || editingSource || pendingUpdate || checkingUpdate || saving || removal || task || draft || confirming ? selected?.id ?? checkingUpdate ?? "*" : null, (row, next) => {
			show({ id: row.id });
			startUpdateReview(row, next);
		}, () => {
			toastManager.add({
				type: "error",
				title: "Finish your current changes and check for updates again."
			});
		});
		const checkForUpdates = async (row, files) => {
			if (disabled || editingSource) return;
			updateController.current?.abort();
			const controller = new AbortController();
			updateController.current = controller;
			setCheckingUpdate(row.id);
			setFailure("");
			try {
				const next = await checkInstalledUpdate(row.id, row.revision, controller.signal, files);
				if (controller.signal.aborted) return;
				if (!next) toastManager.add({
					type: "success",
					title: `${pluginDisplayName(row)} is up to date`
				});
				else startUpdateReview(row, next);
			} catch (cause) {
				if (!controller.signal.aborted) setFailure(pluginDisplayName(row) + ": " + (cause instanceof Error ? cause.message : String(cause)));
			} finally {
				if (updateController.current === controller) setCheckingUpdate(null);
			}
		};
		const checkAll = async () => {
			setFailure("");
			setCheckingAll(true);
			try {
				await pluginManagement.refresh();
				if (updatesOff) return;
				const report = await checkPluginUpdates();
				if (report.checkError || report.failures.length) return;
				const skipped = rows.filter((row) => skipsUpdateCheck(row, pluginManagement.installedCopy(row.id), connected));
				toastManager.add({
					type: "success",
					title: report.offers.some(canOffer) ? "Plugin updates found" : "No plugin updates found",
					...skipped.length && { description: `Not checked: ${skipped.map(pluginDisplayName).join(", ")}` }
				});
			} catch (cause) {
				setFailure(cause instanceof Error ? cause.message : String(cause));
			} finally {
				setCheckingAll(false);
			}
		};
		const openPlugin = (id) => show(id === "plugin-manager" ? "manager" : { id });
		const reviewOffer = (id) => {
			openPlugin(id);
			if (id === "plugin-manager") return manager.reviewChecked();
			const row = rows.find((r) => r.id === id);
			const next = row && checkedUpdate(id, row.revision);
			if (next) startUpdateReview(row, next);
		};
		const renderActions = (row) => /* @__PURE__ */ jsxs("div", {
			className: "flex shrink-0 items-center gap-2",
			children: [/* @__PURE__ */ jsx(PluginUpdateButton, {
				row,
				disabled: disabled || editingSource || updatesOff,
				checking: checkingUpdate === row.id,
				onCheck: (files) => void checkForUpdates(row, files)
			}), renderSwitch(row)]
		});
		const managerUpdate = !manager.staged && !manager.review && !managerDeveloping && /* @__PURE__ */ jsx(UpdateButton, {
			name: "Plugin Manager",
			disabled: !!manager.task || disabled || updatesOff,
			checking: manager.task === "checking",
			label: manager.task === "checking" ? "Checking…" : "Check for updates",
			onClick: () => {
				setDetailTab("Overview");
				manager.check();
			}
		});
		const applyPendingUpdate = async (commit) => {
			if (!pendingUpdate || !selected) return;
			await run(async () => {
				await commit();
				toastManager.add({
					type: "success",
					title: `Updated ${pluginDisplayName(selected)}`
				});
				resetUpdateState();
			});
		};
		const isManager = panel === "manager";
		const developmentReview = draft?.review;
		const developmentBase = isManager ? manager.active : selected && clientSnapshot && {
			item: selected,
			snapshot: clientSnapshot
		};
		const name = isManager ? "Plugin Manager" : selected ? pluginDisplayName(selected) : "Plugin unavailable";
		const reviewing = Boolean(developmentReview) || (isManager ? Boolean(manager.review) : Boolean(pendingUpdate));
		const managing = !reviewing && (isManager || selected && !confirming);
		const closeDevelopmentReview = () => {
			setFailure("");
			setDraft((current) => current && {
				environmentId: current.environmentId,
				changing: !!current.changing
			});
		};
		return /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsxs(SettingsSection, {
				id: "frontend-plugins",
				title: "Installed plugins",
				headerAction: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ jsx(ColumnsMenu, { ...optional }),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							disabled: disabled || checkingAll,
							onClick: () => void checkAll(),
							children: [/* @__PURE__ */ jsx(RefreshCw, {
								"aria-hidden": true,
								className: busy || checkingAll ? "motion-safe:animate-spin" : void 0
							}), updatesOff ? "Refresh plugins" : checkingAll ? "Checking…" : "Check for updates"]
						}),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							onClick: () => show("install"),
							children: [/* @__PURE__ */ jsx(Plus, { "aria-hidden": true }), "Install plugin"]
						})
					]
				}),
				children: [
					(error || !panel && !removal && failure) && /* @__PURE__ */ jsx("p", {
						className: "px-4 py-2 text-sm text-destructive",
						role: "alert",
						children: error || failure
					}),
					!!rejected?.length && /* @__PURE__ */ jsx("p", {
						className: "px-4 py-2 text-sm",
						children: "Use Install plugin to review a new copy with the same ID. You can replace a stored copy without uninstalling it first."
					}),
					rejected?.map((id) => /* @__PURE__ */ jsx("div", {
						className: "px-4 py-2",
						children: /* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "destructive-outline",
							disabled,
							onClick: () => requestRemoval(id, id),
							children: ["Uninstall stored copy of ", id]
						})
					}, id)),
					managerNotice && !manager.staged && /* @__PURE__ */ jsxs("p", {
						className: "px-4 py-2 text-xs text-muted-foreground",
						role: "status",
						children: ["Plugin Manager: ", managerNotice]
					}),
					failures.map((reason) => /* @__PURE__ */ jsx("p", {
						className: "px-4 py-2 text-xs text-destructive",
						role: "alert",
						children: reason
					}, reason)),
					/* @__PURE__ */ jsx(InstalledList, {
						columns: optional.columns,
						updates,
						manager: {
							logo: managerLogo,
							version: manager.version,
							description: manager.description,
							source: managerSource(manager, libraries),
							staged: manager.staged,
							development: !managerDeveloping ? "off" : manager.development.fallback ? "failed" : "running"
						},
						rows,
						disabled: disabled || !!manager.task,
						open: openPlugin,
						review: reviewOffer,
						renderLogo: installedLogo,
						renderSource: (row) => pluginSource(row, pluginManagement.installedCopy(row.id), libraries),
						renderSwitch
					})
				]
			}),
			rows.some((r) => r.pending) && /* @__PURE__ */ jsx(Button, {
				className: "self-start",
				onClick: () => window.location.reload(),
				children: "Reload frontend"
			}),
			panel === "install" && /* @__PURE__ */ jsx(InstallPluginDialog, { onClose: () => show(null) }),
			/* @__PURE__ */ jsxs(PluginDialog, {
				open: isManager || Boolean(panel && typeof panel === "object"),
				name,
				description: isManager ? manager.description : selected?.description ?? "Inspect and configure this frontend plugin.",
				icon: isManager ? managerLogo : selected ? installedLogo(selected) : /* @__PURE__ */ jsx(Blocks, {
					"aria-hidden": true,
					className: "size-4 shrink-0"
				}),
				locked: saving || (isManager ? !!manager.task : editingSource),
				tab: managing ? detailTab : null,
				onTab: setDetailTab,
				onBack: developmentReview ? closeDevelopmentReview : reviewing ? isManager ? manager.dismiss : resetUpdateState : void 0,
				step: developmentReview ? "Development mode" : "Update",
				development: developing,
				confirming: !!confirming,
				actions: managing && (isManager ? managerUpdate : selected && renderActions(selected)),
				onClose: () => {
					if (isManager) manager.dismiss();
					show(null);
				},
				children: [
					!removal && (failure || !isManager && error) && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "mb-4 text-destructive",
						children: failure || error
					}),
					task && /* @__PURE__ */ jsx(AgentTask, {
						task,
						origin: isManager ? manager.development.origin : clientSnapshot?.origin,
						development: developing,
						onClose: () => setTask(null),
						onOpened: () => show(null)
					}),
					developmentReview && developmentBase ? /* @__PURE__ */ jsx(DevelopmentReview, {
						name,
						review: developmentReview,
						installed: developmentBase,
						disabled,
						saving,
						run: (commit) => run(async () => {
							await commit();
							if (isManager) return;
							setDraft(null);
							toastManager.add({
								type: "success",
								title: developing ? `Changed the development folder for ${name}` : `Development mode is on for ${name}`
							});
						}),
						onBack: closeDevelopmentReview
					}, developmentReview.item.revision) : isManager ? manager.review || detailTab === "Overview" ? /* @__PURE__ */ jsx(ManagerDetails, { manager }) : detailTab === "Source" ? /* @__PURE__ */ jsx(DevelopmentSource, {
						development: manager.development,
						children: /* @__PURE__ */ jsx(ManagerSource, { manager })
					}) : catalog && /* @__PURE__ */ jsxs("div", {
						className: "mx-auto w-full max-w-3xl space-y-4",
						children: [/* @__PURE__ */ jsx(DevelopmentSetting, {
							id: "plugin-manager",
							name,
							development: manager.development,
							draft,
							onDraft: setDraft,
							disabled: disabled || !!manager.task,
							blocked: updatesOff,
							run,
							setTask
						}), /* @__PURE__ */ jsx(ManagerSettings, { installation: catalog.installation })]
					}) : !selected ? /* @__PURE__ */ jsx("p", {
						className: "text-muted-foreground",
						children: "Refresh the list to check installed plugins."
					}) : pendingUpdate && clientSnapshot ? /* @__PURE__ */ jsx(UpdateReview, {
						selected,
						pendingUpdate,
						clientSnapshot,
						disabled: disabled || updatesOff && !selected.development,
						saving,
						applyPendingUpdate,
						resetUpdateState
					}, pendingUpdate.item.revision) : confirming ? /* @__PURE__ */ jsx(EnableReview, {
						selected,
						clientSnapshot,
						inspectable,
						disabled,
						saving,
						run,
						onClose: () => show(null)
					}) : detailTab === "Source" ? /* @__PURE__ */ jsx(PluginDevelopmentSource, {
						row: selected,
						children: /* @__PURE__ */ jsx(PluginSource, {
							item: selected,
							snapshot: clientSnapshot,
							inspectable,
							editing: editingSource,
							onEditing: setEditingSource,
							onReview: clientSnapshot && !selected.development && !selected.pending && !checkingUpdate ? async (path, text) => {
								startUpdateReview(selected, await pluginManagement.proposeEdit(selected.id, selected.revision, path, text));
							} : void 0
						})
					}, selected.id) : detailTab === "Overview" ? /* @__PURE__ */ jsx(PluginDetails, {
						selected,
						clientSnapshot,
						inspectable,
						disabled
					}) : /* @__PURE__ */ jsx(PluginSettings, {
						selected,
						clientSnapshot,
						disabled,
						run,
						requestRemoval,
						setTask,
						draft,
						onDraft: setDraft
					})
				]
			}),
			/* @__PURE__ */ jsx(AlertDialog, {
				open: removal !== null,
				onOpenChange: (open) => {
					if (!open && !saving) {
						setRemoval(null);
						setFailure("");
					}
				},
				children: /* @__PURE__ */ jsxs(AlertDialogPopup, { children: [
					/* @__PURE__ */ jsxs(AlertDialogHeader, { children: [/* @__PURE__ */ jsxs(AlertDialogTitle, { children: [
						"Uninstall ",
						removal?.name,
						"?"
					] }), /* @__PURE__ */ jsxs(AlertDialogDescription, { children: [
						"This deletes the stored copy of ",
						removal?.name,
						" from this client and clears its approval. The original source files stay intact.",
						removal?.savesData && " Data it saved on this device also stays. Check its README first if you want to remove that data."
					] })] }),
					failure && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "px-6 text-xs text-destructive",
						children: failure
					}),
					/* @__PURE__ */ jsxs(AlertDialogFooter, { children: [/* @__PURE__ */ jsx(AlertDialogClose, {
						render: /* @__PURE__ */ jsx(Button, {
							variant: "outline",
							disabled: saving
						}),
						children: "Cancel"
					}), /* @__PURE__ */ jsx(Button, {
						variant: "destructive",
						disabled,
						onClick: () => void confirmRemoval(),
						children: saving ? "Uninstalling…" : "Uninstall"
					})] })
				] })
			})
		] });
	}
	// src/views/ShortcutItems.tsx
	var placeIcons = {
		panel: PanelRight,
		dialog: AppWindow
	};
	var headingIcon = "size-3.5 shrink-0";
	function ShortcutItems({ id, chatOpen, open, manage, checklist }) {
		const { actions, visible, setVisible, move } = useSidebarActions();
		const item = actions.find((action) => action.id === id);
		if (!item) return null;
		const { view, pluginId, sidebarOpens } = item;
		const severalViews = actions.filter((action) => action.pluginId === pluginId).length > 1;
		const places = destinations.filter(({ value }) => view.places.includes(value));
		return /* @__PURE__ */ jsxs(ShortcutMenuItems, {
			id,
			pluginId,
			view: {
				id,
				title: view.title,
				severalViews
			},
			manage,
			visible,
			move,
			hide: () => setVisible(id, false),
			hideLabel: "Hide from sidebar",
			checklist,
			children: [
				places.map(({ value, label }) => {
					const needsChat = !chatOpen && (view.needsChat || value === "panel");
					const Icon = placeIcons[value];
					const action = places.length > 1 ? `Open in ${label.toLowerCase()}` : "Open";
					return /* @__PURE__ */ jsxs(MenuItem, {
						disabled: needsChat,
						onClick: () => open(value),
						children: [/* @__PURE__ */ jsx(Icon, { "aria-hidden": true }), needsChat ? `${action} (open a chat first)` : action]
					}, value);
				}),
				/* @__PURE__ */ jsx(MenuSeparator, {}),
				places.length > 1 && /* @__PURE__ */ jsxs(MenuSub, { children: [/* @__PURE__ */ jsxs(MenuSubTrigger, { children: [
					/* @__PURE__ */ jsx(MousePointerClick, { "aria-hidden": true }),
					/* @__PURE__ */ jsx("span", {
						className: "flex-1 whitespace-nowrap",
						children: "Open by default in"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "whitespace-nowrap text-xs text-muted-foreground",
						children: places.find(({ value }) => value === sidebarOpens)?.label
					})
				] }), /* @__PURE__ */ jsx(MenuSubPopup, { children: /* @__PURE__ */ jsx(MenuRadioGroup, {
					value: sidebarOpens,
					onValueChange: (next) => updateViewChoice(id, { sidebarOpens: next }),
					children: places.map(({ value, label }) => /* @__PURE__ */ jsx(MenuRadioItem, {
						value,
						closeOnClick: true,
						children: /* @__PURE__ */ jsxs("span", {
							className: "flex flex-1 items-center justify-between gap-3",
							children: [label, /* @__PURE__ */ jsx(MenuRadioItemIndicator, {})]
						})
					}, value))
				}) })] })
			]
		});
	}
	function ShortcutMenuItems({ id, pluginId, view, manage, visible, move, hide, hideLabel, children, checklist }) {
		const { rows } = usePluginState();
		const row = rows.find((candidate) => candidate.id === pluginId);
		const name = row ? pluginDisplayName(row) : view?.title ?? pluginId;
		const index = visible.findIndex((action) => action.id === id);
		const moves = [
			{
				label: "Move to start",
				to: 0
			},
			{
				label: "Move left",
				to: index - 1
			},
			{
				label: "Move right",
				to: index + 1
			}
		];
		return /* @__PURE__ */ jsxs("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ jsxs(MenuGroup, { children: [
					/* @__PURE__ */ jsxs(MenuGroupLabel, {
						className: "flex items-center gap-2 py-2 pe-10",
						children: [/* @__PURE__ */ jsx("span", {
							className: "-mx-0.5 flex w-4 shrink-0 justify-center",
							children: /* @__PURE__ */ jsx(InstalledLogo, {
								id: pluginId,
								className: headingIcon,
								children: view && !row?.icon ? /* @__PURE__ */ jsx(ViewIcon, {
									id: view.id,
									className: headingIcon
								}) : row && /* @__PURE__ */ jsx(PluginLogo, {
									row,
									className: headingIcon
								})
							})
						}), /* @__PURE__ */ jsxs("span", {
							className: "flex min-w-0 max-w-48 gap-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "truncate",
								children: name
							}), view?.severalViews && view.title !== name && /* @__PURE__ */ jsx("span", {
								className: "truncate font-normal",
								children: view.title
							})]
						})]
					}),
					/* @__PURE__ */ jsx(MenuSeparator, {}),
					children,
					index >= 0 && visible.length > 1 && /* @__PURE__ */ jsxs(MenuSub, { children: [/* @__PURE__ */ jsxs(MenuSubTrigger, { children: [/* @__PURE__ */ jsx(ArrowLeftRight, { "aria-hidden": true }), "Move"] }), /* @__PURE__ */ jsx(MenuSubPopup, { children: moves.map(({ label, to }) => {
						const target = visible[to];
						return /* @__PURE__ */ jsx(MenuItem, {
							disabled: !target || to === index,
							onClick: () => target && move(id, target.id),
							children: label
						}, label);
					}) })] }),
					/* @__PURE__ */ jsxs(MenuItem, {
						onClick: hide,
						children: [/* @__PURE__ */ jsx(EyeOff, { "aria-hidden": true }), hideLabel]
					})
				] }),
				checklist && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(MenuSeparator, {}), /* @__PURE__ */ jsxs(MenuSub, { children: [/* @__PURE__ */ jsxs(MenuSubTrigger, { children: [/* @__PURE__ */ jsx(ListChecks, { "aria-hidden": true }), "Sidebar shortcuts"] }), /* @__PURE__ */ jsx(MenuSubPopup, { children: checklist })] })] }),
				/* @__PURE__ */ jsx(SharedTooltipTrigger, {
					render: /* @__PURE__ */ jsx(MenuItem, {
						"aria-label": "Plugin settings",
						label: "Plugin settings",
						className: "absolute end-0 top-0.5",
						onClick: manage
					}),
					label: "Plugin settings",
					children: /* @__PURE__ */ jsx(Settings, { "aria-hidden": true })
				})
			]
		});
	}
	// src/views/ShortcutStrip.tsx
	/**
	* Keep a drag release from activating a control and Escape from closing the surrounding menu.
	* Escape ends the drag while the pointer is still down, so wait for the release.
	*/
	function shieldDrag({ activatorEvent }) {
		const { pointerId, target } = activatorEvent;
		const doc = target.ownerDocument;
		const view = doc.defaultView;
		const shield = new AbortController();
		const options = {
			capture: true,
			signal: shield.signal
		};
		const stop = (event) => {
			event.stopPropagation();
			if (event.type === "click") event.preventDefault();
		};
		view.addEventListener("blur", () => shield.abort(), { signal: shield.signal });
		view.addEventListener("mouseup", stop, options);
		view.addEventListener("click", stop, options);
		view.addEventListener("keydown", (event) => {
			if (event.key !== "Escape") return;
			event.stopPropagation();
			event.preventDefault();
			doc.dispatchEvent(new view.PointerEvent("pointercancel"));
		}, options);
		const released = (event) => {
			if (event.pointerId === pointerId) setTimeout(() => shield.abort(), 50);
		};
		view.addEventListener("pointerup", released, options);
		view.addEventListener("pointercancel", released, options);
	}
	function useShortcutDrag(move) {
		const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
		return {
			accessibility: { container: usePortalContainer() ?? document.body },
			sensors,
			collisionDetection: closestCenter,
			onDragEnd: ({ active, over }) => {
				if (over && active.id !== over.id) move(String(active.id), String(over.id));
			}
		};
	}
	function ShortcutStrip({ items, move, children, onDragStart }) {
		const drag = useShortcutDrag(move);
		return /* @__PURE__ */ jsx(DndContext, {
			...drag,
			...onDragStart && { onDragStart },
			modifiers: [restrictToHorizontalAxis],
			children: /* @__PURE__ */ jsx(SortableContext, {
				items: items.map((item) => item.id),
				strategy: horizontalListSortingStrategy,
				children
			})
		});
	}
	function useSortableShortcut(id, disabled = false) {
		const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({
			id,
			disabled: {
				draggable: disabled,
				droppable: disabled
			}
		});
		return {
			listeners,
			ref: setNodeRef,
			style: {
				transform: CSS.Translate.toString(transform),
				transition
			},
			isDragging
		};
	}
	// src/views/Buttons.tsx
	function singleButton(node) {
		let current = node;
		while (current.childElementCount === 1) {
			current = current.children[0];
			if (current.hasAttribute("hidden")) return;
			if (current instanceof current.ownerDocument.defaultView.HTMLButtonElement) return current;
		}
	}
	function targetButton(event) {
		const button = singleButton(event.currentTarget);
		if (button?.contains(event.target)) return button;
	}
	function ButtonShortcut({ item, press, movable, open }) {
		const { listeners, ref, style, isDragging } = useSortableShortcut(item.id, !movable);
		return /* @__PURE__ */ jsx("div", {
			ref,
			style,
			"data-plugin-action": item.id,
			className: isDragging ? "relative z-10 shrink-0" : "shrink-0 empty:hidden",
			onPointerDownCapture: (event) => {
				if (!movable || !event.isTrusted || !event.isPrimary || event.button !== 0 || !targetButton(event)) return;
				press.current = event.nativeEvent;
				listeners?.onPointerDown?.(event);
				event.stopPropagation();
			},
			onPointerCancelCapture: () => {
				press.current = null;
			},
			onMouseDownCapture: (event) => {
				if (movable && event.isTrusted && event.button === 0 && targetButton(event)) event.stopPropagation();
			},
			onMouseUpCapture: (event) => {
				const down = press.current;
				press.current = null;
				const button = targetButton(event);
				if (!down || !button || event.button !== 0 || !button.contains(down.target)) return;
				const view = button.ownerDocument.defaultView;
				button.dispatchEvent(new view.PointerEvent("pointerdown", down));
				button.dispatchEvent(new view.MouseEvent("mousedown", down));
			},
			onContextMenu: (event) => {
				if (event.defaultPrevented) return;
				const button = targetButton(event);
				if (!button) return;
				event.preventDefault();
				event.stopPropagation();
				open(button);
			},
			onKeyDown: (event) => {
				if (event.defaultPrevented || !event.shiftKey || event.key !== "F10") return;
				const button = singleButton(event.currentTarget);
				if (!button || event.target !== button) return;
				event.preventDefault();
				button.dispatchEvent(new button.ownerDocument.defaultView.MouseEvent("contextmenu", {
					bubbles: true,
					cancelable: true
				}));
			},
			children: item.content
		});
	}
	function Buttons({ spot, items }) {
		if (spot === "messageActions" || spot === "selectionMenu") return items.map((item) => item.content);
		return /* @__PURE__ */ jsx(ButtonRow, {
			spot,
			items
		});
	}
	function ButtonRow({ spot, items: registered }) {
		const navigate = useNavigate();
		const layout = useButtonLayout(spot);
		const placement = placements[spot];
		const rank = (id) => {
			const index = layout.order.indexOf(id);
			return index < 0 ? layout.order.length : index;
		};
		const items = registered.filter((item) => layout.visible(item.id)).sort((a, b) => rank(a.id) - rank(b.id));
		const move = (id, target) => layout.move(registered, id, target);
		const press = useRef(null);
		const [buttons, setButtons] = useState([]);
		const [observe] = useState(() => (row) => {
			if (!row) return;
			const read = () => {
				const ids = Array.from(row.children).flatMap((node) => singleButton(node) ? [node.getAttribute("data-plugin-action")] : []);
				setButtons((current) => current.length === ids.length && current.every((id, i) => id === ids[i]) ? current : ids);
			};
			const changes = new MutationObserver(read);
			changes.observe(row, {
				childList: true,
				subtree: true,
				attributeFilter: ["hidden"]
			});
			read();
			return () => changes.disconnect();
		});
		const visible = items.filter((item) => buttons.includes(item.id));
		const [menu, setMenu] = useState();
		const selected = visible.find((item) => item.id === menu?.id);
		if (!items.length) return null;
		return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(ShortcutStrip, {
			items: visible,
			move,
			onDragStart: (event) => {
				press.current = null;
				shieldDrag(event);
			},
			children: /* @__PURE__ */ jsx("div", {
				className: "contents",
				ref: observe,
				children: items.map((item) => /* @__PURE__ */ jsx(ButtonShortcut, {
					item,
					press,
					movable: visible.length > 1 && buttons.includes(item.id),
					open: (button) => setMenu({
						id: item.id,
						button,
						rect: button.getBoundingClientRect()
					})
				}, item.id))
			})
		}), /* @__PURE__ */ jsx(Menu, {
			open: !!selected,
			onOpenChange: (open) => {
				if (!open) setMenu(void 0);
			},
			children: menu && selected && /* @__PURE__ */ jsx(MenuPopup, {
				align: "start",
				side: spot === "chatHeader" ? "bottom" : "top",
				anchor: { getBoundingClientRect: () => menu.rect },
				finalFocus: () => menu.button,
				"aria-label": `${placement.title} button`,
				children: /* @__PURE__ */ jsx(ShortcutMenuItems, {
					id: selected.id,
					pluginId: selected.pluginId,
					manage: () => void navigate({
						to: "/settings/plugins",
						search: { plugin: selected.pluginId }
					}),
					visible,
					move,
					hide: () => layout.setVisible(selected.id, false),
					hideLabel: `Hide from ${placement.location}`
				})
			})
		})] });
	}
	// src/views/SidebarItems.tsx
	/**
	* Row padding that leaves a column for the grip. The dots fill only the middle of their 12px icon,
	* so this shows about 7px before them and 5px after.
	*/
	var gripColumn = { paddingInlineStart: "1.125rem" };
	/**
	* T3 draws its own rows just above this list, in the same menu. They get the same column, so every
	* icon lines up.
	*/
	var alignRowsAbove = `[data-slot="menu-checkbox-item"]:has(~ [data-plugin-shortcuts]) {
  padding-inline-start: ${gripColumn.paddingInlineStart};
}`;
	/** Moves rows only up and down, within the list. */
	var withinList = ({ transform, draggingNodeRect: row, containerNodeRect: list }) => ({
		...transform,
		x: 0,
		y: row && list ? Math.min(Math.max(transform.y, list.top - row.top), list.bottom - row.bottom) : transform.y
	});
	function ShortcutRow({ item, movable, onVisible }) {
		const { listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
			id: item.id,
			disabled: !movable
		});
		return /* @__PURE__ */ jsxs(MenuCheckboxItem, {
			ref: setNodeRef,
			style: {
				...movable && gripColumn,
				transform: CSS.Translate.toString(transform),
				transition
			},
			className: isDragging ? "relative z-10 bg-popover shadow-sm" : "relative",
			indicatorPlacement: "end",
			checked: item.sidebar,
			onCheckedChange: onVisible,
			children: [movable && /* @__PURE__ */ jsx("span", {
				ref: setActivatorNodeRef,
				...listeners,
				onPointerDownCapture: (event) => event.currentTarget.setPointerCapture(event.pointerId),
				"aria-hidden": true,
				className: "absolute inset-y-0 start-0 flex cursor-grab touch-none items-center text-muted-foreground/60 hover:text-foreground active:cursor-grabbing",
				style: {
					width: "2rem",
					paddingInlineStart: "0.25rem"
				},
				children: /* @__PURE__ */ jsx(GripVertical, { className: "size-3" })
			}), /* @__PURE__ */ jsxs("span", {
				className: "flex items-center gap-2 text-muted-foreground [&_svg]:size-3.5",
				children: [/* @__PURE__ */ jsx("span", {
					className: "flex size-3.5 shrink-0 items-center justify-center",
					children: /* @__PURE__ */ jsx(ViewIcon, {
						id: item.id,
						className: "size-3.5"
					})
				}), /* @__PURE__ */ jsx("span", {
					className: "text-foreground",
					children: item.view.title
				})]
			})]
		});
	}
	/** Plugin shortcuts share one saved order. T3's own entries have a fixed order and stay above. */
	function SidebarItems({ manage }) {
		const { actions, setVisible, move } = useSidebarActions();
		const drag = useShortcutDrag(move);
		const items = actions.filter((item) => item.defaultSidebar || item.sidebarConfigured);
		const movable = items.length > 1;
		return /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(DndContext, {
				...drag,
				modifiers: [withinList],
				onDragStart: shieldDrag,
				children: /* @__PURE__ */ jsx(SortableContext, {
					items: items.map((item) => item.id),
					children: /* @__PURE__ */ jsx("div", {
						"data-plugin-shortcuts": true,
						children: items.map((item) => /* @__PURE__ */ jsx(ShortcutRow, {
							item,
							movable,
							onVisible: (visible) => setVisible(item.id, visible)
						}, item.id))
					})
				})
			}),
			/* @__PURE__ */ jsx(MenuItem, {
				onClick: manage,
				...movable && { style: gripColumn },
				children: "Manage plugin views…"
			}),
			movable && /* @__PURE__ */ jsx("style", { children: alignRowsAbove })
		] });
	}
	// src/views/SidebarShortcuts.tsx
	var labelOf = (item) => item.disabled ? `${item.title} (open a chat first)` : item.title;
	/**
	* Reports how many shortcuts fit beside the row's other items. Icon buttons are 2rem wide and can
	* shrink to 1.5rem, the size T3 uses when this row is tight. Items that grow, such as undo, only
	* get leftover space, so the buttons keep their full size to leave one button's width for it.
	*/
	function observeRoom(row, report) {
		const measure = () => {
			const rem = parseFloat(getComputedStyle(row.ownerDocument.documentElement).fontSize);
			const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
			const others = [...row.querySelectorAll(":scope > :not([data-plugin-shortcut])")].map((item) => getComputedStyle(item));
			const size = others.some((item) => item.flexGrow !== "0") ? 2 * rem : 1.5 * rem;
			const taken = others.reduce((total, item) => total + gap + (item.flexShrink === "0" ? 2 * rem : size), 0);
			report(Math.floor((row.clientWidth + gap - taken) / (size + gap)));
		};
		const resize = new ResizeObserver(measure);
		const items = new MutationObserver(measure);
		resize.observe(row);
		items.observe(row, { childList: true });
		measure();
		return () => {
			resize.disconnect();
			items.disconnect();
		};
	}
	function SortableShortcut({ item }) {
		const { listeners, ref, style, isDragging } = useSortableShortcut(item.id);
		return /* @__PURE__ */ jsx(SidebarMenuItem, {
			ref,
			...listeners,
			style,
			className: isDragging ? "z-10 min-w-0 *:max-w-full" : "min-w-0 *:max-w-full",
			"data-plugin-shortcut": "",
			"data-sidebar-entry": item.id,
			children: /* @__PURE__ */ jsx(SharedTooltipTrigger, {
				render: /* @__PURE__ */ jsx(SidebarMenuButton, {
					"aria-label": labelOf(item),
					"aria-disabled": item.disabled || void 0,
					className: "aria-disabled:pointer-events-auto aria-disabled:cursor-default",
					onClick: item.onClick,
					size: "icon",
					children: /* @__PURE__ */ jsx(ViewIcon, { id: item.id })
				}),
				label: labelOf(item)
			})
		});
	}
	function SidebarShortcuts({ items, move }) {
		const [overflowOpen, setOverflowOpen] = useState(false);
		const [room, setRoom] = useState(0);
		const [marker] = useState(() => (node) => {
			if (node?.parentElement) return observeRoom(node.parentElement, setRoom);
		});
		const count = items.length <= room ? items.length : Math.max(0, room - 1);
		const inline = items.slice(0, count);
		const overflow = items.slice(count);
		return /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx("li", {
				ref: marker,
				hidden: true,
				"data-plugin-shortcut": ""
			}),
			/* @__PURE__ */ jsx(ShortcutStrip, {
				items: inline,
				move,
				children: inline.map((item) => /* @__PURE__ */ jsx(SortableShortcut, { item }, item.id))
			}),
			overflow.length > 0 && /* @__PURE__ */ jsx(SidebarMenuItem, {
				className: "min-w-0 *:max-w-full",
				"data-plugin-shortcut": "",
				"data-sidebar-entry": "plugin-overflow",
				children: /* @__PURE__ */ jsxs(Menu, {
					open: overflowOpen,
					onOpenChange: setOverflowOpen,
					children: [/* @__PURE__ */ jsx(MenuTrigger, { render: /* @__PURE__ */ jsx(SidebarMenuButton, {
						"aria-label": "More plugin actions",
						size: "icon",
						children: /* @__PURE__ */ jsx(Ellipsis, {})
					}) }), /* @__PURE__ */ jsx(MenuPopup, {
						align: "start",
						side: "top",
						children: overflow.map((item) => /* @__PURE__ */ jsxs(MenuItem, {
							"data-sidebar-entry": item.id,
							disabled: item.disabled,
							className: "data-disabled:pointer-events-auto",
							onClick: item.onClick,
							onContextMenu: () => setOverflowOpen(false),
							children: [/* @__PURE__ */ jsx(ViewIcon, { id: item.id }), labelOf(item)]
						}, item.id))
					})]
				})
			})
		] });
	}
	// src/views/PanelItems.tsx
	function PanelItems({ items, place }) {
		const rows = items.map((item) => place === "menu" ? /* @__PURE__ */ jsxs(MenuItem, {
			onClick: item.onClick,
			children: [/* @__PURE__ */ jsx(ViewIcon, {
				id: item.id,
				className: "size-3.5"
			}), item.title]
		}, item.id) : /* @__PURE__ */ jsxs("button", {
			type: "button",
			"data-surface-row": item.id,
			onClick: item.onClick,
			className: "flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-(--control-radius) px-2.5 text-left text-sm transition-colors hover:bg-accent/60 focus-visible:bg-accent/60",
			children: [/* @__PURE__ */ jsx(ViewIcon, { id: item.id }), /* @__PURE__ */ jsx("span", {
				className: "min-w-0 flex-1 truncate",
				children: item.title
			})]
		}, item.id));
		if (rows.length < 2) return rows;
		return place === "menu" ? /* @__PURE__ */ jsxs(MenuGroup, { children: [/* @__PURE__ */ jsx(MenuGroupLabel, { children: "Plugin views" }), rows] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("h4", {
			className: "mt-2 px-2.5 text-xs font-medium text-muted-foreground",
			children: "Plugin views"
		}), rows] });
	}
	// src/shared/Notification.tsx
	function Notification({ notice }) {
		useEffect(() => {
			const id = "error" in notice ? toastManager.add({
				type: "error",
				title: notice.name + " update failed",
				description: notice.error
			}) : toastManager.add({
				title: notice.name + " has changed",
				actionProps: notice.reload ? {
					children: "Update and reload",
					onClick: notice.reload
				} : {
					children: "View changes",
					onClick: notice.review
				},
				...notice.reload ? { data: {
					actionLayout: "stacked-end",
					secondaryActionProps: {
						children: "View changes",
						onClick: notice.review
					}
				} } : { description: "Review changes to the plugin format or access before applying." },
				timeout: 0
			});
			return () => {
				toastManager.close(id);
			};
		}, [notice]);
		return null;
	}
	return {
		Panel: PluginsPanel,
		DiffView: PluginDiffView,
		ViewIcon,
		ViewDialog,
		Buttons,
		SidebarItems,
		ShortcutItems,
		SidebarShortcuts,
		PanelItems,
		Appearance: PluginAppearanceRows,
		Notification
	};
}
