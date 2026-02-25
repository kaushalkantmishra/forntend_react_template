import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useEffect, useState } from 'react'
import {
  ButtonLoading,
  RHFTextField,
  FormProviders,
  RHFPasswordField,
} from '@/components/forms'
import { useStore } from '@/store'
import { useApi, useApiPost, usePostMutation } from '@/hooks/useCustomQuery'
import { authApi, getErrorMessage } from '@/lib'
import { decryptPassword, encryptPassword } from '@/hooks/useCrypto'
import { Image } from '@/components/image'
import UseSystemUniqueID from '@/hooks/useGenerateUniqueSystemID'
import ThemeSwitch from '@/components/theme-switch'
import { LoginResponse, CaptchaResponse } from './types'

const schema = yup.object({
  email: yup
    .string()
    .email('Enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 8 characters')
    .required(),
  captcha: yup.string().required('Please enter the captcha'),
})

export default function LoginForm() {
  const [captchaImage, setCaptchaImage] = useState<string>('')
  const { uniqueId, fingerprint } = UseSystemUniqueID()
  const postLogin = usePostMutation({})
  const { login } = useStore()
  const [remainingTime, setRemainingTime] = useState<number>(0)

  const methods = useForm<yup.InferType<typeof schema>>({
    defaultValues: {
      email: '',
      password: '',
      captcha: '',
    },
    resolver: yupResolver(schema),
  })

  // Countdown timer for rate limiting
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (remainingTime > 0) {
      timer = setInterval(() => {
        setRemainingTime((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [remainingTime])

  const getCaptchaData = useApi<any>({
    api: `${authApi.getCaptcha}`,
    key: 'getCaptcha',
    value: [],
    options: {
      enabled: true,
    },
  })

  // Fetch CAPTCHA from API
  const fetchCaptcha = async () => {
    if (getCaptchaData?.data) {
      // API returns { captcha_id: 'uuid', captcha_code: 'text' }
      const captchaText = decryptPassword(
        getCaptchaData?.data.data.captcha_code
      )
      const canvas = document.createElement('canvas')
      canvas.width = 200
      canvas.height = 50
      const ctx = canvas.getContext('2d')

      if (ctx) {
        // Background with gradient
        const gradient = ctx.createLinearGradient(
          0,
          0,
          canvas.width,
          canvas.height
        )
        gradient.addColorStop(0, '#f9fafb')
        gradient.addColorStop(1, '#e5e7eb')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Add noise dots
        for (let i = 0; i < 30; i++) {
          ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.2})`
          ctx.fillRect(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            1,
            1
          )
        }

        // Add noise lines
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(0, 0, 0, ${Math.random() * 0.15})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
          ctx.lineTo(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
          ctx.stroke()
        }

        // Text with shadow
        ctx.font = 'bold 26px Arial'
        ctx.fillStyle = '#374151'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)'
        ctx.shadowBlur = 2
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1

        // Add slight rotation and spacing to each character
        const chars = captchaText.split('')
        const startX = (canvas.width - chars.length * 20) / 2
        chars.forEach((char: string, i: number) => {
          const x = startX + i * 24 + 15
          const y = canvas.height / 2 + (Math.random() - 0.5) * 5
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate((Math.random() - 0.5) * 0.3)
          ctx.fillText(char, 0, 0)
          ctx.restore()
        })

        setCaptchaImage(canvas.toDataURL())
      }
    }
  }

  // Load CAPTCHA on component mount
  useEffect(() => {
    fetchCaptcha()
  }, [getCaptchaData?.data])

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

    try {
      const response = await postLogin.mutateAsync({
        api: authApi.login,
        data: {
          email: data.email,
          password: encryptPassword(data.password),
          captcha_code: encryptPassword(data.captcha),
          captcha_id: getCaptchaData?.data?.data?.captcha_id, // Send captcha_id to verify CAPTCHA on server
          systemUniqueId: fingerprint,
        },
      })

      // console.log('response', response)

      if (response?.data?.status) {
        const loginResponse = response.data as LoginResponse
        await login(loginResponse)
        toast.success(loginResponse.message)
      } else {
        toast.error(response?.data?.message)
        // Refresh CAPTCHA on failed login
        getCaptchaData?.refetch()
        methods.setValue('captcha', '')
      }
    } catch (error: any) {
      if (error?.response?.status === 429) {
        const message = error.response.data.message
        const seconds = parseInt(message.match(/\d+/)?.[0] || '60')
        setRemainingTime(seconds)
        toast.error(message)
      } else {
        const errorMessage =
          error?.response?.data?.message || getErrorMessage(error.message)
        toast.error(errorMessage)
      }
      // Refresh CAPTCHA on error
      getCaptchaData?.refetch()
      methods.setValue('captcha', '')
    } finally {
      methods.reset({
        ...methods.getValues(),
        email: '',
        password: '',
        captcha: '',
      })
    }
  }

  const handleRefreshCaptcha = () => {
    getCaptchaData?.refetch()
    methods.setValue('captcha', '')
  }

  return (
    <>
      <header className='h-[7vh] w-full border-b border-gray-200 bg-white dark:bg-slate-950 dark:border-slate-800'>
        <div className='container mx-auto xl:max-w-6xl'>
          <nav className='flex items-center justify-between' id='desktop-menu'>
            <a className='' href=''>
              <div className='mt-6 font-bold text-xl dark:text-gray-100'>
                Login - WhatsApp CRM System
              </div>
            </a>
            <div className='mt-6'>
              <ThemeSwitch />
            </div>
          </nav>
        </div>
      </header>
      <main className='flex h-[80vh] items-center justify-center bg-gray-100 dark:bg-slate-900'>
        <div className='w-full'>
          <div className='container mx-auto px-4 xl:max-w-6xl'>
            <div className='-mx-4 flex flex-row flex-wrap'>
              <div className='w-full max-w-full flex-shrink px-4 lg:w-1/2'>
                <div className='mb-12 w-full max-w-full px-2 sm:px-12 lg:mb-0 lg:pr-20'>
                  <div className='relative'>
                    <div className='rounded-lg bg-white p-6 shadow-xl sm:px-12 sm:py-8 dark:bg-slate-950 dark:border dark:border-slate-800'>
                      <div className='space-y-3 text-center'>
                        <h1 className='text-center text-2xl font-bold leading-normal text-gray-800 dark:text-gray-100'>
                          Welcome Back
                        </h1>
                        <div className='flex items-center justify-center'>
                          <div className='mb-7 w-10 border border-b border-black dark:border-gray-500'></div>
                        </div>
                      </div>

                      {remainingTime > 0 && (
                        <div className='mb-6 rounded-lg bg-red-50 p-4 border border-red-200 dark:bg-red-900/20 dark:border-red-900/50 animate-pulse'>
                          <div className='flex'>
                            <div className='flex-shrink-0'>
                              <svg className='h-5 w-5 text-red-400' viewBox='0 0 20 20' fill='currentColor'>
                                <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
                              </svg>
                            </div>
                            <div className='ml-3'>
                              <h3 className='text-sm font-medium text-red-800 dark:text-red-400'>
                                Access Temporarily Blocked
                              </h3>
                              <div className='mt-2 text-sm text-red-700 dark:text-red-300'>
                                <p>
                                  Too many failed attempts. Please wait <b>{remainingTime}</b> seconds before trying again.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <FormProviders
                        methods={methods}
                        onSubmit={methods.handleSubmit(onSubmit)}
                      >
                        <div className='space-y-4'>
                          <div className='space-y-2'>
                            <RHFTextField
                              className='w-full px-5 py-5 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 disabled:opacity-50'
                              name='email'
                              inputValidation={['removeSpace', 'email']}
                              placeholder='Enter your User Name'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                              disabled={remainingTime > 0}
                            />
                          </div>
                          <div className='space-y-2'>
                            <RHFPasswordField
                              className='w-full px-5 py-5 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 disabled:opacity-50'
                              name='password'
                              placeholder='Enter your password'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                              disabled={remainingTime > 0}
                            />
                          </div>

                          {/* CAPTCHA Section */}
                          <div className='space-y-2'>
                            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300'>
                              Enter CAPTCHA
                            </label>
                            <div className='flex items-center space-x-3'>
                              {/* CAPTCHA Image */}
                              <div className='flex-shrink-0'>
                                {getCaptchaData?.isLoading ? (
                                  <div className='flex h-[50px] w-[150px] items-center justify-center rounded border border-gray-300 bg-gray-100 dark:bg-slate-900 dark:border-slate-800'>
                                    <svg
                                      className='h-5 w-5 animate-spin text-gray-500'
                                      xmlns='http://www.w3.org/2000/svg'
                                      fill='none'
                                      viewBox='0 0 24 24'
                                    >
                                      <circle
                                        className='opacity-25'
                                        cx='12'
                                        cy='12'
                                        r='10'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                      ></circle>
                                      <path
                                        className='opacity-75'
                                        fill='currentColor'
                                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                                      ></path>
                                    </svg>
                                  </div>
                                ) : captchaImage ? (
                                  <img
                                    src={captchaImage}
                                    alt='CAPTCHA'
                                    className={`h-[50px] w-[150px] rounded border border-gray-300 object-contain ${remainingTime > 0 ? 'opacity-50' : ''}`}
                                  />
                                ) : (
                                  <div className='flex h-[50px] w-[150px] items-center justify-center rounded border border-gray-300 bg-gray-100 text-xs text-gray-500 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-400'>
                                    Failed to load
                                  </div>
                                )}
                              </div>

                              {/* Refresh Button */}
                              <button
                                type='button'
                                onClick={handleRefreshCaptcha}
                                disabled={getCaptchaData?.isLoading || remainingTime > 0}
                                className='p-2 text-gray-500 transition-colors hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50'
                                title='Refresh CAPTCHA'
                              >
                                <svg
                                  className={`h-5 w-5 ${getCaptchaData?.isLoading ? 'animate-spin' : ''}`}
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
                              className='w-full px-5 py-3 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 disabled:opacity-50'
                              name='captcha'
                              placeholder='Enter the text shown in the image'
                              autoComplete='off'
                              onPaste={preventCopyPaste}
                              onCopy={preventCopyPaste}
                              onCut={preventCopyPaste}
                              onKeyDown={preventKeyboardShortcuts}
                              disabled={remainingTime > 0}
                            />
                          </div>

                          <div>
                            <ButtonLoading
                              type='submit'
                              isLoading={methods.formState.isSubmitting}
                              disabled={remainingTime > 0}
                              className='mt-2 w-full px-4 py-5 shadow-none disabled:opacity-50 disabled:cursor-not-allowed'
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
                        </div>
                      </FormProviders>
                    </div>
                  </div>
                </div>
              </div>
              <div className='w-full max-w-full flex-shrink px-4 lg:w-1/2 flex flex-col justify-center'>
                <div className='mt-6 text-center lg:mt-0'>
                  <Image
                    src='/dak_logo.png'
                    alt='WhatsApp CRM'
                    className='h-64 w-auto mx-auto'
                  />
                  <div className='mt-2 px-4'>
                    <h1 className='text-bold mb-2 text-2xl dark:text-gray-200'>
                      Automate your customer communication with ease
                    </h1>
                    <p className='mb-4 text-base text-gray-500 dark:text-gray-400'>
                      Manage your customer interactions seamlessly and efficiently.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className='h-[10vh] w-full border-t border-gray-200 bg-white py-6 dark:bg-slate-950 dark:border-slate-800'>
        <div className='container mx-auto w-full px-4 xl:max-w-6xl'>
          <div className='mx-auto px-4'>
            <div className='-mx-4 flex flex-row flex-wrap'>
              <div className='w-full max-w-full flex-shrink px-4 text-center md:w-1/2 md:ltr:text-left md:rtl:text-right'>
                <ul className='space-x-4 ltr:pl-0 rtl:pr-0 dark:text-gray-400'>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500 dark:hover:text-indigo-400' href='#'>
                      Support |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500 dark:hover:text-indigo-400' href='#'>
                      Help Center |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500 dark:hover:text-indigo-400' href='#'>
                      Privacy |
                    </a>
                  </li>
                  <li className='inline-block ltr:mr-3 rtl:ml-3'>
                    <a className='hover:text-indigo-500 dark:hover:text-indigo-400' href='#'>
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
              <div className='w-full max-w-full flex-shrink px-4 text-center md:w-1/2 md:ltr:text-right md:rtl:text-left'>
                <p className='mb-0 mt-3 md:mt-0 dark:text-gray-400'>
                  <a href='#' className='hover:text-indigo-500 dark:hover:text-indigo-400'>
                    Sresth Dakshin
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
