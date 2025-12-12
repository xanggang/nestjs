import Layout, {siteTitle} from "../../components/layout";
import Head from "next/head";
import Link from 'next/link'

export default function Home({ allPostsData }) {
  console.log(allPostsData);
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      <Link href="/dis">dis</Link>
    </Layout>
  );
}
