import React from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layouts/Layout';
import Bookslider from '@/components/Slider/Bookslider';
import BookCont from '@/components/BookComp/BookCont';

const Admission = () => {
  const router = useRouter();
  const { mid, lang } = router.query;

  // Convert mid to a number (safely)
  const parsedMid = typeof mid === 'string' ? parseInt(mid) : undefined;
  const parsedLang = typeof lang === 'string' ? lang : undefined;

  return (
    <Layout>
     Hello
    </Layout>
  );
};

export default Admission;
