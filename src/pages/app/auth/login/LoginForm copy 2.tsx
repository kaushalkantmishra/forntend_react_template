import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  ButtonLoading,
  RHFTextField,
  FormProviders,
  RHFPasswordField,
} from '@/components/forms'
import { useStore } from '@/store'
import { usePostMutation } from '@/hooks/useCustomQuery'
import { authApi, getErrorMessage } from '@/lib'

import { encryptPassword } from '@/hooks/useCrypto'
import { Image } from '@/components/image'
import UseCaptchaGenerator from '@/hooks/UseCaptchaGenerator'

const schema = yup.object({
  email: yup
    .string()
    .email('Enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .required(),
  captcha: yup.string().required('Please enter the captcha'),
})

export default function LoginForm() {
  const { captchaImage, verifyCaptcha, generateRandomCaptcha } =
    UseCaptchaGenerator()
  const postLogin = usePostMutation({})
  const { login } = useStore()
  const methods = useForm<yup.InferType<typeof schema>>({
    defaultValues: {
      email: '',
      password: '',
      captcha: '',
    },
    resolver: yupResolver(schema),
  })

  const preventCopyPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    return false
  }

  const preventKeyboardShortcuts = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.ctrlKey || e.metaKey) {
      if (['c', 'v', 'x'].includes(e.key.toLowerCase())) {
        e.preventDefault()
      }
    }
  }

  const onSubmit = async (data: yup.InferType<typeof schema>) => {
    console.log('data', data)

    // Verify CAPTCHA first
    if (!verifyCaptcha(data.captcha, methods.reset)) {
      toast.error('Invalid CAPTCHA. Please try again.')
      return
    }

    try {
      const response = await postLogin.mutateAsync({
        api: authApi.login,
        data: {
          email: data.email,
          password: encryptPassword(data.password),
          // Don't send captcha to server since it's verified client-side
        },
      })
      console.log('response', response)
      if (response?.data?.status) {
        await login(response?.data as any)
        toast.success(response?.data?.message)
      } else {
        toast.error(response?.data?.message)
      }
    } catch (error: any) {
      toast.error(getErrorMessage(error.message))
    } finally {
      methods.reset({
        ...methods.getValues(),
        email: '',
        password: '',
        captcha: '',
      })
      generateRandomCaptcha() // Refresh CAPTCHA after each submission
    }
  }

  return (
    <>
      <header className=' darks:bg-gray-800 darks:border-gray-800 h-[7vh] w-full border-b border-gray-200 bg-white'>
        <div className='container mx-auto xl:max-w-6xl '>
          <nav className=' ' id='desktop-menu'>
            <a className='' href=''>
              <div className='mt-6'>
                {' '}
                <span className='text-xl font-bold uppercase'>
                  Login - Bug Tracking System
                </span>
              </div>
            </a>
          </nav>
        </div>
      </header>
      <main className='flex h-[80vh] items-center justify-center bg-gray-100'>
        <div className=' darks:bg-gray-900 darks:bg-opacity-40 bg-gray-100'>
          <div className='container mx-auto px-4 xl:max-w-6xl '>
            <div className='-mx-4 flex flex-row flex-wrap '>
              <div className='w-full max-w-full flex-shrink px-4 lg:w-1/2 '>
                <div className='mb-12 w-full max-w-full px-2 sm:px-12 lg:mb-0 lg:pr-20  '>
                  <div className='relative'>
                    <div className='darks:bg-gray-800 rounded-lg bg-white p-6 shadow-xl sm:px-12 sm:py-8'>
                      <div className='space-y-3 text-center'>
                        <h1 className='darks:text-gray-300 mb-  text-center text-2xl font-bold leading-normal text-gray-800'>
                          Welcome Back
                        </h1>
                        <div className='flex items-center justify-center '>
                          <div className='mb-7 w-10 border border-b border-black'></div>
                        </div>
                      </div>
                      <FormProviders
                        methods={methods}
                        onSubmit={methods.handleSubmit(onSubmit)}
                      >
                        <div className='space-y-4'>
                          <div className='space-y-2'>
                            <RHFTextField
                              className=' w-full bg-background px-5 py-5'
                              name='email'
                              inputValidation={['removeSpace', 'email']}
                              placeholder='Enter your User Name'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                            />
                          </div>
                          <div className='space-y-2'>
                            <RHFPasswordField
                              className='w-full bg-background px-5 py-5'
                              name='password'
                              placeholder='Enter your password'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                            />
                          </div>

                          {/* CAPTCHA Section */}
                          <div className='space-y-2'>
                            <label className='block text-sm font-medium text-gray-700'>
                              Enter CAPTCHA
                            </label>
                            <div className='flex items-center space-x-3'>
                              {/* CAPTCHA Image */}
                              <div className='flex-shrink-0'>
                                <img
                                  src={captchaImage}
                                  alt='CAPTCHA'
                                  className='h-[50px] w-[150px] rounded border border-gray-300'
                                />
                              </div>

                              {/* Refresh Button */}
                              <button
                                type='button'
                                onClick={() => {
                                  generateRandomCaptcha()
                                  methods.setValue('captcha', '')
                                }}
                                className='p-2 text-gray-500 transition-colors hover:text-gray-700'
                                title='Refresh CAPTCHA'
                              >
                                <svg
                                  className='h-5 w-5'
                                  fill='none'
                                  stroke='currentColor'
                                  viewBox='0 0 24 24'
                                >
                                  <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
                                  />
                                </svg>
                              </button>
                            </div>

                            {/* CAPTCHA Input */}
                            <RHFTextField
                              className='w-full bg-background px-5 py-3'
                              name='captcha'
                              placeholder='Enter the text shown in the image'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                            />
                          </div>

                          <div>
                            <ButtonLoading
                              type='submit'
                              isLoading={methods.formState.isSubmitting}
                              className='mt-2  w-full px-4 py-5 shadow-none'
                            >
                              <svg
                                xmlnsXlink='http://www.w3.org/2000/svg'
                                fill='currentColor'
                                className='bi bi-box-arrow-in-right mr-1 inline-block h-4 w-4 ltr:mr-2 rtl:ml-2'
                                viewBox='0 0 16 16'
                              >
                                <path
                                  fillRule='evenodd'
                                  d='M6 3.5a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 0-1 0v2A1.5 1.5 0 0 0 6.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2h-8A1.5 1.5 0 0 0 5 3.5v2a.5.5 0 0 0 1 0v-2z'
                                />
                                <path
                                  fillRule='evenodd'
                                  d='M11.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5H1.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3z'
                                />
                              </svg>
                              Login
                            </ButtonLoading>
                          </div>
                          {/* <div className='flex items-center gap-2'>
                            <hr className='flex-1' />
                            <span>or</span>
                            <hr className='flex-1' />
                          </div> */}
                          {/* <div className='text-center'>
                            <Link to='/auth/forgot-password'>
                              <span className='text-sm text-primary'>
                                Forgot password?
                              </span>
                            </Link>
                          </div> */}
                        </div>
                      </FormProviders>
                    </div>
                  </div>
                </div>
              </div>
              <div className='w-full max-w-full flex-shrink px-4 lg:w-1/2'>
                <div className='mt-6 text-center lg:mt-0'>
                  <Image
                    src='/images/legallogo.png'
                    alt='welcome'
                    className='h-68 '
                  />
                  <div className='mt-2 px-4'>
                    <h1 className='text-bold mb-2 text-2xl'>
                      Serve Citizen Services with Ease of Access
                    </h1>
                    <p className='mb-4 text-base text-gray-500'>
                      Manage citizen government services with easy of access and
                      serve them in on time.{' '}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className=' darks:bg-gray-800 darks:border-gray-800 h-[10vh] w-full border-t border-gray-200 bg-white py-6'>
        <div className='container mx-auto w-full px-4 xl:max-w-6xl'>
          <div className='mx-auto px-4'>
            <div className='-mx-4 flex flex-row flex-wrap'>
              <div className='w-full max-w-full flex-shrink px-4 text-center md:w-1/2 md:ltr:text-left md:rtl:text-right'>
                <ul className='space-x-4 ltr:pl-0 rtl:pr-0'>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500' href='#'>
                      Support |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500' href='#'>
                      Help Center |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500' href='#'>
                      Privacy |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500' href='#'>
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
              <div className='w-full max-w-full flex-shrink px-4 text-center md:w-1/2 md:ltr:text-right md:rtl:text-left'>
                <p className='mb-0 mt-3 md:mt-0'>
                  <a href='#' className='hover:text-indigo-500'>
                    UD&HD
                  </a>{' '}
                  | All right reserved
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
