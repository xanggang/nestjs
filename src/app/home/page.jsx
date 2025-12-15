import Layout, {siteTitle} from "../../components/layout";
import Head from "next/head";
import Link from 'next/link'
import { getCloudflareContext } from "@opennextjs/cloudflare";

export default async function Home({ allPostsData }) {
  const { results } = await  getCloudflareContext().env.DB
    .prepare("select * from Customers")
    .all()
  return Response.json(results);

  console.log(env);

  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      { results }

      <Link href="/dis">dis</Link>
    </Layout>
  );
}
