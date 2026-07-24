import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { packages, getPackageBySlug } from '@/lib/packages';
import PackageDetailClient from './PackageDetailClient';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = getPackageBySlug(params.slug);
  if (!pkg) return { title: 'Package Not Found | Roha Travel' };
  return {
    title: `${pkg.title} | Roha Travel`,
    description: pkg.overview.slice(0, 155),
  };
}

export default function PackagePage({ params }: Props) {
  const pkg = getPackageBySlug(params.slug);
  if (!pkg) notFound();
  return <PackageDetailClient pkg={pkg} />;
}
