import Layout, {siteTitle} from "../../components/layout";
import Head from "next/head";
import Link from 'next/link'

export default function Dis() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      <h1 className="text-4xl font-bold text-red-50 text" >Welcome to Next.js!</h1>

      <Link href="/home">home</Link>
    </Layout>
  );
}
