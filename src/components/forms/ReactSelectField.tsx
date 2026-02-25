import Select, { Props } from 'react-select'
import { useFormContext, Controller } from 'react-hook-form'

type SelectProps = Props & {
  name: string
  data: { value: string; label: string }[]
  selectedText?: string
  label?: string
  className?: string
  children?: React.ReactNode
  isRequired?: boolean
}

const ReactSelectField = ({
  children,
  name,
  label,
  selectedText,
  className,
  data,
  isRequired,
  ...other
}: SelectProps) => {
  const { control, setValue, watch } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, ...field }, fieldState: { error } }) => (
        <>
          <h1 className='text-gray-700 dark:text-gray-200 '>
            {label} {isRequired && <span className='text-red-400'>*</span>}
          </h1>
          <Select
            {...field}
            onChange={(e: any) => {
              setValue(name, e)
            }}
            value={data.find((item) => item.value === watch(name))}
            options={data}
            classNamePrefix='select'
            // className={cn(
            //   "flex h-12 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            //   error ? "border-red-400" : null,
            //   className
            // )}
            styles={{
              control: (styles) => ({
                ...styles,
                borderRadius: '0.7rem',
                border: '1px solid #D1D5DB',
                color: '#6B7280',
                padding: '0.30rem 0.5rem',
              }),
            }}
            {...other}
          />
          {error && (
            <span className='text-sm text-red-400'>{error.message}</span>
          )}
          {children}
        </>
      )}
    />
  )
}

export default ReactSelectField
