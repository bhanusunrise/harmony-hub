import { Bars } from 'react-loader-spinner'


export default function Loader() {
  return (
    <Bars
      height="80"
      width="80"
      color="#FF8D1A"
      ariaLabel="bars-loading"
      wrapperStyle={{}}
      wrapperClass=""
      visible={true}
    />
  )
}