import { defineStore } from "pinia";

type BreadcrumbType = {
  title: string;
  disabled: boolean;
  href: string | null;
}

type HeadType = {
	title: string;
	subtitle: string;
}

export interface InterfaceInfo {
	breadcrumbs: BreadcrumbType[];
	user: object;
	head: HeadType;
}

export const useInfo = defineStore("info", {
	state: (): InterfaceInfo => ({
		breadcrumbs: [],
		user: {},
		head: {
			title: '',
			subtitle: ''
		},
	}),
	actions: {
		setBreadcrumbs(dataBreadcrumbs: BreadcrumbType[]) {
			this.breadcrumbs = dataBreadcrumbs;
		},
		setUser(dataUser: object) {
			this.user = dataUser;
		},
		setHead(dataHead: HeadType) {
			this.head = dataHead
		},
	},
	getters: {
	},
});
