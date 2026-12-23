import type { Component } from 'svelte';
import BuildingIcon from '@lucide/svelte/icons/building';
import MailIcon from '@lucide/svelte/icons/mail';
import CalendarIcon from '@lucide/svelte/icons/calendar-days';
import PhoneIcon from '@lucide/svelte/icons/phone-forwarded';
import HeadsetIcon from '@lucide/svelte/icons/headset';
import StoreIcon from '@lucide/svelte/icons/store';
import LandmarkIcon from '@lucide/svelte/icons/landmark';
import BotIcon from '@lucide/svelte/icons/bot';
import PenLineIcon from '@lucide/svelte/icons/pen-line';
import ReceiptIcon from '@lucide/svelte/icons/receipt-text';
import LayoutIcon from '@lucide/svelte/icons/layout-template';

export type Service = {
	title: string;
	text: string;
	icon: Component;
	/** 近日公開のとき: 公開予定日 */
	release?: string;
};

/** ご利用中のサービス（見本。契約しているサービスの例。文面は、現在のポータルと同じ） */
export const inUse: Service[] = [
	{
		title: 'バーチャルオフィス',
		text: '自宅の住所を出さずに、事業用の住所が持てます。',
		icon: BuildingIcon
	},
	{
		title: '郵便物',
		text: '届いた郵便を、オフィスに行かずに確認・受け取りできます。',
		icon: MailIcon
	}
];

/** 今すぐ使えるサービスのうち、ご利用中ではないもの（文面は、現在のポータルと同じ） */
export const available: Service[] = [
	{ title: '貸し会議室', text: '来客や商談の場所に困りません。', icon: CalendarIcon },
	{
		title: '電話転送',
		text: '会社の番号にかかった電話を、手元の携帯で受けられます。',
		icon: PhoneIcon
	},
	{ title: '秘書代行', text: '電話に出られなくても、用件を取りこぼしません。', icon: HeadsetIcon },
	{
		title: 'ワンストップモール',
		text: '会員だけの交流の場で、ビジネスの輪が広がります。',
		icon: StoreIcon
	}
];

/** 近日公開のサービス */
export const comingSoon: Service[] = [
	{
		title: '法人設立',
		text: '株式会社・合同会社の設立書類を作成し、PDF で出力できます。',
		icon: LandmarkIcon
	},
	{
		title: 'ワンストップAIボット',
		text: '専用環境で動くAIチャットボットを利用できます。',
		icon: BotIcon,
		release: '2026/12/24'
	},
	{
		title: '1SBC SignKit',
		text: '契約書への署名・締結をオンラインで行えます。',
		icon: PenLineIcon,
		release: '2027/1/14'
	},
	{
		title: 'AI経理',
		text: '領収書・請求書の保管と、マネーフォワード連携を管理します。',
		icon: ReceiptIcon,
		release: '2027/2/12'
	},
	{
		title: 'AIホームページ開発',
		text: 'ホームページの制作を依頼し、進み具合を確認します。',
		icon: LayoutIcon,
		release: '2027/2/25'
	}
];
