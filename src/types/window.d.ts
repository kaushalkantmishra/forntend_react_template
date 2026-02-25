export {}

declare global {
  interface Window {
    __REACT_DEVTOOLS_GLOBAL_HOOK__?: {
      inject?: (internals: any) => void
      onCommitFiberRoot?: (
        rendererID: number,
        root: any,
        priorityLevel?: any
      ) => void
      onCommitFiberUnmount?: (rendererID: number, fiber: any) => void
      supportsFiber?: boolean
      renderers?: Map<number, any>
      [key: string]: any
    }
    React?: any
    ReactDOM?: any
  }
}
