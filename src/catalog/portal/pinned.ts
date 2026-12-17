import type { Component } from 'svelte';
import MailIcon from '@lucide/svelte/icons/mail';
import CalendarIcon from '@lucide/svelte/icons/calendar-days';
import StoreIcon from '@lucide/svelte/icons/store';

/** ユーザーが選んだ「ピン留めしたサービス」（見本）。ホームのボタンと、左メニューで共通に使う */
export const pinned: { title: string; icon: Component }[] = [
	{ title: '郵便物', icon: MailIcon },
	{ title: '貸し会議室', icon: CalendarIcon },
	{ title: 'ワンストップモール', icon: StoreIcon }
];
