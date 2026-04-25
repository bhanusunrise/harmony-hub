import { Bars } from 'react-loader-spinner'


export default function Loader() {
  return (
    <Bars
      height="30"
      width="30"
      color="#FF8D1A"
      ariaLabel="bars-loading"
      wrapperStyle={{}}
      wrapperClass=""
      visible={true}
    />
  )
}