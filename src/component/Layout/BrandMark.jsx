import logoLT from '../../assets/logo_LT.png';

const BrandMark = ({ textClassName = 'text-xl', iconClassName = 'h-9 w-9' }) => {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logoLT}
        alt="Location Technologies logo"
        className={`${iconClassName} object-contain`}
      />

      <span className={`${textClassName} font-bold tracking-tight text-white leading-none`}>
        Location <span className="text-[#10b981]">Technologies</span>
      </span>
    </div>
  );
};

export default BrandMark;