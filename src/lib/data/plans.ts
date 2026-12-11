export type PostCategory = 'Health' | 'Promotion' | 'News' | 'Community';

export interface Post {
	title: string;
	desc: string;
	author: string;
	date: string;
	location: string;
	img: string;
	category: PostCategory;
}

export const plans: Post[] = [
	{
		title: 'Free Health Checkup Week',
		desc: 'Book a free basic checkup for your dog or cat with our partner vet.',
		author: 'Dr. Kim, Partner Vet',
		date: '30 min ago',
		location: 'Main Store',
		img: '/img/healthcheckup.png',
		category: 'Health',
	},
	{
		title: 'Weekend Food Sale',
		desc: 'Up to 30% off dog and cat food every Saturday and Sunday.',
		author: 'Pet Shop Team',
		date: '2 days ago',
		location: 'Main Store & Online',
		img: '/img/freefood.png',
		category: 'Promotion',
	},
	{
		title: 'New Arrivals: Puppies & Kittens',
		desc: 'Meet our newest family members, vaccinated and ready for a loving home.',
		author: 'Pet Shop Team',
		date: '5 days ago',
		location: 'Main Store',
		img: '/img/newarrivals.png',
		category: 'News',
	},
	{
		title: 'Pet of the Month',
		desc: 'Send us a photo of your pet for a chance to be featured and win a gift box.',
		author: 'Community Manager',
		date: 'A week ago',
		location: 'Online',
		img: '/img/petofrhemonth.png',
		category: 'Community',
	},
	{
		title: 'Vaccination Reminder',
		desc: 'Keep your pet protected. Ask us about the yearly vaccination schedule.',
		author: 'Dr. Kim, Partner Vet',
		date: '2 weeks ago',
		location: 'Main Store',
		img: '/img/vaccination.png',
		category: 'Health',
	},
];