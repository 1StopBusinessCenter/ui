<script module lang="ts">
	export interface SidebarAppUser {
		name: string;
		email?: string;
		avatarSrc?: string;
	}
</script>

<script lang="ts">
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import type { ComponentProps, Snippet } from 'svelte';
	import { cn } from '../../../utils.js';
	import * as Avatar from '../avatar/index.js';
	import * as DropdownMenu from '../dropdown-menu/index.js';
	import { useSidebar } from './context.svelte.js';
	import Content from './sidebar-content.svelte';
	import Footer from './sidebar-footer.svelte';
	import Header from './sidebar-header.svelte';
	import MenuButton from './sidebar-menu-button.svelte';
	import MenuItem from './sidebar-menu-item.svelte';
	import Menu from './sidebar-menu.svelte';
	import Rail from './sidebar-rail.svelte';
	import Root from './sidebar.svelte';

	type RootProps = Omit<ComponentProps<typeof Root>, 'children'>;

	let {
		collapsible = 'icon',
		brandName,
		brandIconSrc,
		subtitle,
		headerHref,
		headerActive = false,
		onHeaderClick,
		headerAriaLabel,
		headerExpanded = false,
		headerMenu,
		headerMenuAlign = 'start',
		headerMenuClass = 'w-72',
		header,
		user = null,
		accountLabel = 'アカウントメニュー',
		accountOpen = $bindable(false),
		accountTriggerProps,
		accountMenu,
		footerBefore,
		footer,
		rail = true,
		closeOnLinkClick = true,
		headerClass,
		contentClass,
		footerClass,
		children,
		...restProps
	}: RootProps & {
		brandName?: string;
		brandIconSrc?: string;
		subtitle?: string;
		headerHref?: string;
		headerActive?: boolean;
		onHeaderClick?: (event: MouseEvent) => void;
		headerAriaLabel?: string;
		headerExpanded?: boolean;
		headerMenu?: Snippet;
		headerMenuAlign?: 'start' | 'center' | 'end';
		headerMenuClass?: string;
		header?: Snippet;
		user?: SidebarAppUser | null;
		accountLabel?: string;
		accountOpen?: boolean;
		accountTriggerProps?: Record<string, unknown>;
		accountMenu?: Snippet;
		footerBefore?: Snippet;
		footer?: Snippet;
		rail?: boolean;
		closeOnLinkClick?: boolean;
		headerClass?: string;
		contentClass?: string;
		footerClass?: string;
		children?: Snippet;
	} = $props();

	const sidebar = useSidebar();
	const displayName = $derived((user?.name ?? '').trim() || user?.email || '');
	const initial = $derived(Array.from(displayName)[0]?.toLocaleUpperCase() ?? 'U');
	const showDefaultHeader = $derived(Boolean(brandName || brandIconSrc || subtitle));

	function handleLinkActivation(event: MouseEvent): void {
		if (!closeOnLinkClick || !sidebar.isMobile) return;
		if (event.target instanceof Element && event.target.closest('a[href]')) {
			sidebar.setOpenMobile(false);
		}
	}
</script>

{#snippet identity()}
	{#if brandIconSrc}
		<img
			src={brandIconSrc}
			alt=""
			width="32"
			height="32"
			class="size-8 shrink-0 rounded-md object-contain"
		/>
	{/if}
	<span
		class="grid min-w-0 flex-1 grid-cols-1 text-start leading-tight group-data-[collapsible=icon]:hidden"
	>
		{#if brandName}
			<span class="truncate text-xs font-semibold tracking-tight">{brandName}</span>
		{/if}
		{#if subtitle}
			<span class="truncate text-xs text-muted-foreground">{subtitle}</span>
		{/if}
	</span>
{/snippet}

<Root {collapsible} {...restProps}>
	{#if header || showDefaultHeader}
		<Header
			class={cn('h-16 shrink-0 justify-center border-b px-2 py-0', headerClass)}
			onclick={handleLinkActivation}
		>
			{#if header}
				{@render header()}
			{:else}
				<Menu>
					<MenuItem>
						{#if headerMenu}
							<DropdownMenu.Root>
								<DropdownMenu.Trigger>
									{#snippet child({ props })}
										<MenuButton
											{...props}
											size="lg"
											tooltipContent={subtitle ?? brandName}
											tooltipContentProps={{ class: 'max-w-none' }}
											aria-label={headerAriaLabel ?? subtitle ?? brandName}
											class="h-12 cursor-pointer gap-1.5 ps-2 pe-1 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground group-data-[collapsible=icon]:p-0!"
										>
											{@render identity()}
											<ChevronsUpDownIcon
												class="ms-auto shrink-0 group-data-[collapsible=icon]:hidden"
											/>
										</MenuButton>
									{/snippet}
								</DropdownMenu.Trigger>
								<DropdownMenu.Content
									class={headerMenuClass}
									align={headerMenuAlign}
									sideOffset={8}
								>
									{@render headerMenu()}
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						{:else if headerHref}
							<MenuButton
								size="lg"
								isActive={headerActive}
								tooltipContent={brandName ?? subtitle}
								class="h-12 gap-2 ps-2 pe-1"
							>
								{#snippet child({ props })}
									<a
										{...props}
										href={headerHref}
										aria-current={headerActive ? 'page' : undefined}
										onclick={onHeaderClick}
									>
										{@render identity()}
									</a>
								{/snippet}
							</MenuButton>
						{:else if onHeaderClick}
							<MenuButton
								size="lg"
								tooltipContent={subtitle ?? brandName}
								aria-label={headerAriaLabel ?? subtitle ?? brandName}
								aria-haspopup="dialog"
								aria-expanded={headerExpanded}
								class="h-12 cursor-pointer gap-1.5 ps-2 pe-1 aria-expanded:bg-sidebar-accent aria-expanded:text-sidebar-accent-foreground"
								onclick={onHeaderClick}
							>
								{@render identity()}
								<ChevronsUpDownIcon class="ms-auto shrink-0 group-data-[collapsible=icon]:hidden" />
							</MenuButton>
						{:else}
							<div
								role="group"
								aria-label={headerAriaLabel ?? subtitle ?? brandName}
								title={subtitle ?? brandName}
								class="flex h-12 items-center gap-2 overflow-hidden px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
							>
								{@render identity()}
							</div>
						{/if}
					</MenuItem>
				</Menu>
			{/if}
		</Header>
	{/if}

	<Content class={contentClass} onclick={handleLinkActivation}>
		{@render children?.()}
	</Content>

	{#if footer || footerBefore || user}
		<Footer class={footerClass} onclick={handleLinkActivation}>
			{#if footer}
				{@render footer()}
			{:else}
				{@render footerBefore?.()}
				{#if user}
					<Menu>
						<MenuItem>
							<DropdownMenu.Root bind:open={accountOpen}>
								<DropdownMenu.Trigger>
									{#snippet child({ props })}
										<MenuButton
											{...props}
											{...accountTriggerProps}
											size="lg"
											tooltipContent={accountLabel}
											aria-label={accountLabel}
											class="cursor-pointer data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
										>
											<Avatar.Root class="size-8 shrink-0 rounded-lg">
												{#if user.avatarSrc}
													<Avatar.Image src={user.avatarSrc} alt={displayName} />
												{/if}
												<Avatar.Fallback
													class="rounded-lg bg-primary/15 font-semibold text-foreground"
												>
													{initial}
												</Avatar.Fallback>
											</Avatar.Root>
											<span class="min-w-0 flex-1 text-left group-data-[collapsible=icon]:hidden">
												<span class="block truncate text-sm font-medium">{displayName}</span>
												{#if user.email}
													<span class="block truncate text-xs text-muted-foreground"
														>{user.email}</span
													>
												{/if}
											</span>
											<ChevronsUpDownIcon
												class="ms-auto size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden"
											/>
										</MenuButton>
									{/snippet}
								</DropdownMenu.Trigger>
								<DropdownMenu.Content
									class="w-64"
									align="end"
									side={sidebar.isMobile ? 'bottom' : 'right'}
									sideOffset={8}
								>
									<DropdownMenu.Group>
										<DropdownMenu.Label>
											<p class="truncate">{displayName}</p>
											{#if user.email}
												<p class="mt-1 truncate text-xs font-normal text-muted-foreground">
													{user.email}
												</p>
											{/if}
										</DropdownMenu.Label>
									</DropdownMenu.Group>
									{#if accountMenu}
										<DropdownMenu.Separator />
										{@render accountMenu()}
									{/if}
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						</MenuItem>
					</Menu>
				{/if}
			{/if}
		</Footer>
	{/if}

	{#if rail && collapsible !== 'none'}
		<Rail />
	{/if}
</Root>
