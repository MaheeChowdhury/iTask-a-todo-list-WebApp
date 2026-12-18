const Navbar = () => {
  return (
    <nav className="flex justify-around bg-slate-700 text-white py-2">
      <div className="logo">
        <span className='font-bold text-xl mx-8'>iTask</span>
      </div>
      <ul className="flex gap-8 mx-9">
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>  {/* //here we can also use duration-50/60 or of any numbers we want */}
        <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li> {/* //here we can also use duration-50/60 or of any numbers we want */}
      </ul>
    </nav>
  )
}

export default Navbar
