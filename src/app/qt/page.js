'use client'
import Layout, {siteTitle} from "../../components/layout";
import Head from "next/head";
import Link from 'next/link'

import { useRouter } from 'next/navigation'



export default function Home({ allPostsData }) {
  console.log(allPostsData);

  const router = useRouter()
  function onChange() {
    console.log(111);
    router.push('/home')
  }
  return (
    <div className='w-fit h-full'>

      <button onClick={onChange}> onChange </button>
    </div>
  );
}
