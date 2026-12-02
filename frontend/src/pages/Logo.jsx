import monLogo from '../assets/Logo.png';

export function Logo(){
  return (
    <div className="logo">
      <div className="logo-mark">
        <img className="logoKely" src={monLogo} alt="Logo de mon application" />
      </div>
    </div>
  );
}