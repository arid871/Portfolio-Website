import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import https from 'https';

const supabaseUrl = 'https://0ec90b57d6e95fcbda19832f.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function uploadResume() {
  try {
    console.log('Creating storage bucket...');

    const { data: buckets, error: listError } = await supabase.storage.listBuckets();

    if (listError) {
      console.error('Error listing buckets:', listError);
      return;
    }

    const bucketExists = buckets.some(b => b.name === 'resumes');

    if (!bucketExists) {
      const { data, error } = await supabase.storage.createBucket('resumes', {
        public: true,
        fileSizeLimit: 10485760,
      });

      if (error) {
        console.error('Error creating bucket:', error);
        return;
      }
      console.log('Bucket created successfully');
    } else {
      console.log('Bucket already exists');
    }

    console.log('\nPlease manually upload your resume PDF to Supabase Storage:');
    console.log('1. Go to https://supabase.com/dashboard/project/0ec90b57d6e95fcbda19832f/storage/buckets');
    console.log('2. Select the "resumes" bucket');
    console.log('3. Upload your MD_ARID_Resume.pdf file');
    console.log('4. The public URL will be: https://0ec90b57d6e95fcbda19832f.supabase.co/storage/v1/object/public/resumes/MD_ARID_Resume.pdf');

  } catch (error) {
    console.error('Error:', error);
  }
}

uploadResume();
