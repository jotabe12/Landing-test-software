import svgPaths from "./svg-92o6jtmcom";
import imgWeightLossScaleWithCentimeterStethoscopeDumbbellClipboardPenDietConcept1 from "./f538d880815f2713f214d37fb2e1bb9a7a8ba12d.png";
import imgImage1 from "./f3ca999c9bc3e30c6572b7867417078595ec2b28.png";
import imgAvatars3DAvatar16 from "./9b19bc03f645625ddb77cba0433d55782d515d52.png";
import imgAvatars3DAvatar25 from "./0e6eadbacda221fc45e1a6ae68b1aebc124dd548.png";
import imgAvatars3DAvatar8 from "./5f8ea6b9caf08d167684ed154ad8a85f97b6913b.png";
import imgAvatars3DAvatar6 from "./a0b846e76cae6700516f401c2b0ddceeb96a6402.png";
import imgNutrIaRemovebgPreview1 from "./13a3056f8ed63916b41bc3290ec6b427519ea179.png";

function Text() {
  return <div className="absolute bg-[#62be68] left-[20.8px] rounded-[26843500px] size-[8px] top-[15.3px]" data-name="Text" />;
}

function Container() {
  return (
    <div className="bg-[rgba(255,255,255,0.15)] h-[38.6px] relative rounded-[26843500px] shrink-0 w-[399.3px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(255,255,255,0.25)] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <Text />
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[21px] left-[207.8px] text-[14px] text-[rgba(255,255,255,0.92)] text-center top-[8.4px] whitespace-nowrap">Plataforma de nutrición con inteligencia artificial</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[149.6px] relative shrink-0 w-[700.237px]" data-name="Heading 1">
      <div className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[0] left-[350.5px] text-[69.264px] text-center text-white top-[-0.6px] tracking-[-2px] whitespace-nowrap">
        <p className="leading-[74.805px] mb-0">Nutrición Inteligente</p>
        <p className="leading-[74.805px] text-[#a8f0c8]">para tu dIA</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[105px] relative shrink-0 w-[520px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[35px] left-[260px] text-[20px] text-[rgba(255,255,255,0.85)] text-center top-[-1.2px] w-[520px]">Da tu primer paso hacia una nueva forma de mantenerte saludable — planes personalizados con IA para toda tu familia.</p>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#2467b8] flex-[1_0_0] h-[59px] min-w-px relative rounded-[16px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[27px] left-[116px] text-[18px] text-center text-white top-[14.6px] whitespace-nowrap">Comenzar Gratis</p>
      </div>
    </button>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(255,255,255,0.15)] h-[60.6px] relative rounded-[16px] shrink-0 w-[174.538px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[27px] left-[87.3px] text-[18px] text-center text-white top-[15.4px] whitespace-nowrap">Ver Planes</p>
      </div>
    </div>
  );
}

function Container1({ onNavigateToRegister }: { onNavigateToRegister?: () => void }) {
  return (
    <div className="content-stretch flex gap-[16px] h-[60.6px] items-center relative shrink-0 w-[421.837px]" data-name="Container">
      <Button onClick={onNavigateToRegister} />
      <Button1 />
    </div>
  );
}

function MainHero({ onNavigateToRegister }: { onNavigateToRegister?: () => void }) {
  return (
    <div className="h-[743px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(152.708deg, rgba(45, 139, 87, 0.82) 0%, rgba(10, 30, 20, 0.72) 100%)" }} data-name="MainHero">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[31px] items-center justify-center pb-[66px] pt-[154px] px-[220px] relative size-full">
          <Container />
          <Heading />
          <Paragraph />
          <Container1 onNavigateToRegister={onNavigateToRegister} />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return <div className="absolute bg-[#2d8b57] blur-[90px] left-[763px] opacity-25 rounded-[26843500px] size-[700px] top-[-216px]" data-name="Container" />;
}

function Container4() {
  return <div className="absolute bg-[#c8cce5] blur-[70px] left-[-100px] opacity-15 rounded-[26843500px] size-[500px] top-[483.91px]" data-name="Container" />;
}

function Container2() {
  return (
    <div className="h-[831px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container7() {
  return <div className="bg-[#2d8b57] flex-[60_0_0] h-px min-w-px" data-name="Container" />;
}

function Text1() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[179.338px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-0 text-[#2d8b57] text-[13px] top-[0.6px] tracking-[3px] uppercase whitespace-nowrap">Nuestra Historia</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pr-[808.662px] relative size-full">
          <Container7 />
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[51.713px] relative shrink-0 w-[498px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[0] left-0 text-[#1a2e23] text-[46.176px] top-[0.6px] tracking-[-1px] whitespace-nowrap">
          <span className="leading-[51.717px]">{`¿Quiénes `}</span>
          <span className="leading-[51.717px] text-[#2d8b57]">Somos?</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[162px] relative shrink-0 w-[498px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[0] left-0 text-[#2d4a38] text-[0px] top-[-1.2px] w-[498px]">
          <span className="leading-[32.4px] text-[18px]">{`Nosotros somos `}</span>
          <span className="font-['Alexandria:Bold',sans-serif] font-bold leading-[32.4px] text-[#1a2e23] text-[18px]">ConsultorIA</span>
          <span className="leading-[32.4px] text-[18px]">, una startup fundada en 2026 por estudiantes de la Universidad Peruana de Ciencias Aplicadas, dedicada al desarrollo de soluciones de software que integran inteligencia artificial como parte central del producto.</span>
        </p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[129.6px] relative shrink-0 w-[498px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[0] left-0 text-[#1a2e23] text-[0px] top-[-1.2px] w-[498px]">
          <span className="leading-[32.4px] text-[18px]">NutrIA</span>
          <span className="font-['Alexandria:Regular',sans-serif] font-normal leading-[32.4px] text-[#2d4a38] text-[18px]">{` es nuestra plataforma web interactiva, intuitiva y multiplataforma diseñada para brindar apoyo y seguimiento nutricional a padres de familia, jóvenes universitarios y adultos mayores.`}</span>
        </p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[48px] left-[77.96px] text-[#2d8b57] text-[32px] text-center top-0 whitespace-nowrap">2026</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-[77.74px] text-[#5a7a68] text-[13px] text-center top-[0.6px] whitespace-nowrap">Fundación</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col h-[67.5px] items-start left-0 top-[24.8px] w-[155.325px]" data-name="Container">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[48px] left-[78.01px] text-[#2d8b57] text-[32px] text-center top-0 whitespace-nowrap">3</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-[77.88px] text-[#5a7a68] text-[13px] text-center top-[0.6px] whitespace-nowrap">Segmentos atendidos</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex flex-col h-[67.5px] items-start left-[171.32px] top-[24.8px] w-[155.338px]" data-name="Container">
      <Container15 />
      <Container16 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[48px] left-[77.8px] text-[#2d8b57] text-[32px] text-center top-0 whitespace-nowrap">100%</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-[77.92px] text-[#5a7a68] text-[13px] text-center top-[0.6px] whitespace-nowrap">IA integrada</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[67.5px] items-start left-[342.66px] top-[24.8px] w-[155.338px]" data-name="Container">
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[117.1px] relative shrink-0 w-[498px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(45,139,87,0.2)] border-b-[0.8px] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container11 />
        <Container14 />
        <Container17 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[24px] relative shrink-0 w-[276.738px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#2d4a38] text-[16px] top-[0.4px] whitespace-nowrap">¿Deseas saber más sobre nosotros?</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#2467b8] h-[52px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[165.675px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Alexandria:Medium',sans-serif] font-medium leading-[24px] left-[83.5px] text-[16px] text-center text-white top-[14.4px] whitespace-nowrap">Conócenos →</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[52px] relative shrink-0 w-[498px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-center relative size-full">
        <Paragraph3 />
        <Button2 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] h-[640.413px] items-start left-0 top-0 w-[498px]" data-name="Container">
      <Heading1 />
      <Paragraph1 />
      <Paragraph2 />
      <Container10 />
      <Container20 />
    </div>
  );
}

function Container21() {
  return <div className="absolute bg-[#2d8b57] h-[560px] left-[550px] opacity-30 rounded-[24px] top-[28.2px] w-[498px]" data-name="Container" />;
}

function Container22() {
  return <div className="absolute bg-[#eaecf5] h-[560px] left-[574px] opacity-50 rounded-[24px] top-[52.2px] w-[498px]" data-name="Container" />;
}

function ImageEquipoDeNutrIa() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[560px] left-[562px] overflow-clip rounded-[24px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] top-[40.2px] w-[498px]" data-name="Image (Equipo de NutrIA)">
      <div className="absolute left-[-19px] size-[537px] top-[12.3px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-[#e4ffdb] relative rounded-[14px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[6.4px] pl-[6.263px] pr-[6.275px] pt-[3.6px] relative size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal h-[30px] leading-[30px] not-italic relative shrink-0 text-[#0a0a0a] text-[20px] w-[20px]">🥗</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-0 text-[#1a2e23] text-[13px] top-[0.6px] whitespace-nowrap">Nutrición con IA</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[16.5px] left-0 text-[#5a7a68] text-[11px] top-[-0.4px] whitespace-nowrap">Personalizada para ti</p>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[36px] relative shrink-0 w-[114.575px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container26 />
        <Container27 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[72px] items-center left-[530px] px-[20px] py-[16px] rounded-[16px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)] top-[496.2px] w-[206.575px]" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[640.413px] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container21 />
      <Container22 />
      <ImageEquipoDeNutrIa />
      <Container23 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[683.913px] items-start left-[150px] px-[40px] top-[74px] w-[1140px]" data-name="Container">
      <Container6 />
      <Container8 />
    </div>
  );
}

function AboutSection() {
  return (
    <div className="bg-[#f4f9f6] content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-name="AboutSection">
      <Container2 />
      <Container5 />
    </div>
  );
}

function Container29() {
  return <div className="absolute bg-[#2d8b57] blur-[100px] left-[-100px] opacity-10 rounded-[26843500px] size-[800px] top-[-200px]" data-name="Container" />;
}

function Container30() {
  return <div className="absolute bg-[#c8cce5] blur-[80px] left-[640px] opacity-8 rounded-[26843500px] size-[600px] top-[673.66px]" data-name="Container" />;
}

function Container28() {
  return (
    <div className="h-full overflow-clip relative shrink-0 w-[1154px]" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[19.5px] left-[467.27px] top-[8.15px] w-[125.438px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-[63.5px] text-[#83f0c1] text-[13px] text-center top-[0.6px] tracking-[3px] uppercase whitespace-nowrap">Testimonios</p>
    </div>
  );
}

function Container33() {
  return <div className="absolute bg-[#62be68] h-px left-[407.27px] opacity-50 top-[17.4px] w-[48px]" data-name="Container" />;
}

function Container34() {
  return <div className="absolute bg-[#62be68] h-px left-[604.71px] opacity-50 top-[17.4px] w-[48px]" data-name="Container" />;
}

function Heading2() {
  return (
    <div className="absolute h-[51.713px] left-0 top-[51.65px] w-[1060px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[51.717px] left-[530.79px] text-[46.176px] text-center text-white top-[0.6px] tracking-[-1px] whitespace-nowrap">Lo que dicen nuestros usuarios</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[63px] left-[290px] top-[119.36px] w-[480px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[31.5px] left-[240px] text-[18px] text-[rgba(255,255,255,0.6)] text-center top-[-1px] w-[480px]">Historias reales de personas que mejoraron su nutrición con NutrIA.</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[182.363px] relative shrink-0 w-full" data-name="Container">
      <Text2 />
      <Container33 />
      <Container34 />
      <Heading2 />
      <Paragraph4 />
    </div>
  );
}

function QuoteMark() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[36px]" data-name="QuoteMark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 28">
        <g clipPath="url(#clip0_1_451)" id="QuoteMark">
          <path d={svgPaths.p16d43f00} fill="var(--fill-0, #2D8B57)" fillOpacity="0.35" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_451">
            <rect fill="white" height="28" width="36" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[131.25px] left-0 top-[48px] w-[452.4px]" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[26.25px] left-0 text-[#2d4a38] text-[15px] top-[-1.8px] w-[453px]">Sinceramente no esperaba que me gustara tanto. Vivo sola desde que entré a la universidad y mi alimentación era un desastre. Con NutrIA armo mi plan de la semana en minutos y el dashboard me muestra exactamente qué me está faltando. Lo recomiendo a todas mis compañeras.</p>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[179.25px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <QuoteMark />
        <Paragraph5 />
      </div>
    </div>
  );
}

function ImageValentinaR21Anos() {
  return (
    <div className="aspect-[120/120] content-stretch flex items-center justify-center overflow-clip relative rounded-[26843500px] shrink-0 w-full" data-name="Image (Valentina R. — 21 años)">
      <div className="aspect-[120/120] flex-[1_0_0] min-w-px relative" data-name="Avatars / 3d_avatar_16">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatars3DAvatar16} />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative rounded-[26843500px] shrink-0 size-[52px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[1.6px] pt-[3.6px] px-[3.6px] relative rounded-[inherit] size-full">
        <ImageValentinaR21Anos />
      </div>
      <div aria-hidden="true" className="absolute border-[#2d8b57] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[22.5px] left-0 text-[#1a2e23] text-[15px] top-[-1.4px] whitespace-nowrap">Valentina R. — 21 años</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#7a9a88] text-[13px] top-[0.6px] whitespace-nowrap">Estudiante de Administración, San Miguel</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="flex-[280.4_0_0] h-[42px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph6 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[6.25%_8.75%_16.25%_8.75%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2 12.4">
            <path d={svgPaths.p206a1300} fill="var(--fill-0, #E8A045)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StarRating() {
  return (
    <div className="h-[16px] relative shrink-0 w-[88px]" data-name="StarRating">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start relative size-full">
        <Icon />
        <Icon1 />
        <Icon2 />
        <Icon3 />
        <Icon4 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[72.8px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(112,162,136,0.15)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center pt-[20.8px] relative size-full">
        <Container38 />
        <Container39 />
        <StarRating />
      </div>
    </div>
  );
}

function TestimonialCard() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[341.65px] items-start justify-between left-0 p-[32.8px] rounded-[24px] top-0 w-[518px]" data-name="TestimonialCard">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(112,162,136,0.15)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <Container36 />
      <Container37 />
    </div>
  );
}

function QuoteMark1() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[36px]" data-name="QuoteMark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 28">
        <g clipPath="url(#clip0_1_443)" id="QuoteMark">
          <path d={svgPaths.p16d43f00} fill="var(--fill-0, #62BE68)" fillOpacity="0.35" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_443">
            <rect fill="white" height="28" width="36" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="absolute h-[131.25px] left-0 top-[48px] w-[452.4px]" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[26.25px] left-0 text-[#2d4a38] text-[15px] top-[-1.8px] w-[453px]">Tengo dos hijos y siempre fue un dolor de cabeza organizar las comidas pensando en que sean nutritivas para todos. Con NutrIA ingresé los perfiles de cada uno y me genera recomendaciones para el hogar completo. El dashboard familiar es lo que más uso. ¡Ya no improviso cada día!</p>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[179.25px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <QuoteMark1 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function ImageCarmenL34Anos() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px overflow-clip relative rounded-[26843500px] w-full" data-name="Image (Carmen L. — 34 años)">
      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Avatars / 3d_avatar_25">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatars3DAvatar25} />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative rounded-[26843500px] shrink-0 size-[52px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[1.6px] pt-[3.6px] px-[3.6px] relative rounded-[inherit] size-full">
        <ImageCarmenL34Anos />
      </div>
      <div aria-hidden="true" className="absolute border-[#62be68] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[22.5px] left-0 text-[#1a2e23] text-[15px] top-[-1.4px] whitespace-nowrap">Carmen L. — 34 años</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#7a9a88] text-[13px] top-[0.6px] whitespace-nowrap">Madre de familia, Surco</p>
    </div>
  );
}

function Container43() {
  return (
    <div className="flex-[280.4_0_0] h-[42px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StarRating1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[88px]" data-name="StarRating">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start relative size-full">
        <Icon5 />
        <Icon6 />
        <Icon7 />
        <Icon8 />
        <Icon9 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[72.8px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(112,162,136,0.15)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center pt-[20.8px] relative size-full">
        <Container42 />
        <Container43 />
        <StarRating1 />
      </div>
    </div>
  );
}

function TestimonialCard1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[341.65px] items-start justify-between left-[542px] p-[32.8px] rounded-[24px] top-0 w-[518px]" data-name="TestimonialCard">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(112,162,136,0.15)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <Container40 />
      <Container41 />
    </div>
  );
}

function QuoteMark2() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[36px]" data-name="QuoteMark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 28">
        <g clipPath="url(#clip0_1_440)" id="QuoteMark">
          <path d={svgPaths.p16d43f00} fill="var(--fill-0, #2467B8)" fillOpacity="0.35" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_440">
            <rect fill="white" height="28" width="36" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute h-[131.25px] left-0 top-[48px] w-[452.4px]" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[26.25px] left-0 text-[#2d4a38] text-[15px] top-[-1.8px] w-[453px]">Lo que más me convenció fue el agente de recomendaciones. Le pones tu perfil y te dice qué comer según lo que necesitas, nada genérico. Yo tenía los niveles de hierro bajos y ni lo sabía. La interfaz es rápida y se ve bien desde el celular. Ya la tienen varios de mi salón.</p>
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[179.25px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <QuoteMark2 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function ImageDiegoM23Anos() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px overflow-clip relative rounded-[26843500px] w-full" data-name="Image (Diego M. — 23 años)">
      <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Avatars / 3d_avatar_8">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatars3DAvatar8} />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="relative rounded-[26843500px] shrink-0 size-[52px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[1.6px] pt-[3.6px] px-[3.6px] relative rounded-[inherit] size-full">
        <ImageDiegoM23Anos />
      </div>
      <div aria-hidden="true" className="absolute border-[#2467b8] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[22.5px] left-0 text-[#1a2e23] text-[15px] top-[-1.4px] whitespace-nowrap">Diego M. — 23 años</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#7a9a88] text-[13px] top-[0.6px] whitespace-nowrap">Estudiante de Ingeniería, Los Olivos</p>
    </div>
  );
}

function Container47() {
  return (
    <div className="flex-[280.4_0_0] h-[42px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph12 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon14() {
  return (
    <div className="flex-[1_0_0] h-[16px] min-w-px relative" data-name="Icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-[6.25%_8.75%_16.25%_8.75%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2 12.4">
            <path d={svgPaths.p206a1300} fill="var(--fill-0, #E8A045)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StarRating2() {
  return (
    <div className="h-[16px] relative shrink-0 w-[88px]" data-name="StarRating">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start relative size-full">
        <Icon10 />
        <Icon11 />
        <Icon12 />
        <Icon13 />
        <Icon14 />
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[72.8px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(112,162,136,0.15)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center pt-[20.8px] relative size-full">
        <Container46 />
        <Container47 />
        <StarRating2 />
      </div>
    </div>
  );
}

function TestimonialCard2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[341.65px] items-start justify-between left-0 p-[32.8px] rounded-[24px] top-[365.65px] w-[518px]" data-name="TestimonialCard">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(112,162,136,0.15)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <Container44 />
      <Container45 />
    </div>
  );
}

function QuoteMark3() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[36px]" data-name="QuoteMark">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 28">
        <g clipPath="url(#clip0_1_440)" id="QuoteMark">
          <path d={svgPaths.p16d43f00} fill="var(--fill-0, #2467B8)" fillOpacity="0.35" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_440">
            <rect fill="white" height="28" width="36" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="absolute h-[131.25px] left-0 top-[48px] w-[452.4px]" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[26.25px] left-0 text-[#2d4a38] text-[15px] top-[-1.8px] w-[453px]">Mi hija me la instaló y pensé que no iba a poder usarla, pero la aplicación es muy ordenadita, todo está donde uno espera encontrarlo. Pude registrar mis datos sola y revisé mis métricas sin ayuda. Ya le recomendé a dos amigas del barrio.</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[179.25px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <QuoteMark3 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function ImageRosaT58Anos() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px overflow-clip relative rounded-[26843500px] w-full" data-name="Image (Rosa T. — 58 años)">
      <div className="aspect-[120/120] flex-[1_0_0] min-w-px relative" data-name="Avatars / 3d_avatar_6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatars3DAvatar6} />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative rounded-[26843500px] shrink-0 size-[52px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[1.6px] pt-[3.6px] px-[3.6px] relative rounded-[inherit] size-full">
        <ImageRosaT58Anos />
      </div>
      <div aria-hidden="true" className="absolute border-[#2467b8] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[22.5px] left-0 text-[#1a2e23] text-[15px] top-[-1.4px] whitespace-nowrap">Rosa T. — 58 años</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#7a9a88] text-[13px] top-[0.6px] whitespace-nowrap">Ama de casa, Jesús María</p>
    </div>
  );
}

function Container51() {
  return (
    <div className="flex-[280.4_0_0] h-[42px] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph15 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p33355e00} fill="var(--fill-0, #E8A045)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StarRating3() {
  return (
    <div className="h-[16px] relative shrink-0 w-[88px]" data-name="StarRating">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start relative size-full">
        <Icon15 />
        <Icon16 />
        <Icon17 />
        <Icon18 />
        <Icon19 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[72.8px] relative shrink-0 w-[452.4px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(112,162,136,0.15)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center pt-[20.8px] relative size-full">
        <Container50 />
        <Container51 />
        <StarRating3 />
      </div>
    </div>
  );
}

function TestimonialCard3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[341.65px] items-start justify-between left-[542px] p-[32.8px] rounded-[24px] top-[365.65px] w-[518px]" data-name="TestimonialCard">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(112,162,136,0.15)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <Container48 />
      <Container49 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[707.3px] relative shrink-0 w-full" data-name="Container">
      <TestimonialCard />
      <TestimonialCard1 />
      <TestimonialCard2 />
      <TestimonialCard3 />
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[64px] h-[953.663px] items-start left-[150px] px-[40px] top-[93px] w-[1140px]" data-name="Container">
      <Container32 />
      <Container35 />
    </div>
  );
}

function TestimoniosSection() {
  return (
    <div className="bg-[#1a2e23] content-stretch flex gap-[10px] h-[1139px] items-center overflow-clip relative shrink-0 w-full" data-name="TestimoniosSection">
      <Container28 />
      <Container31 />
    </div>
  );
}

function Container53() {
  return <div className="absolute bg-[#2d8b57] blur-[100px] left-[-200px] opacity-12 rounded-[26843500px] size-[900px] top-[-300px]" data-name="Container" />;
}

function Container54() {
  return <div className="absolute bg-[#c8cce5] blur-[80px] left-[640px] opacity-10 rounded-[26843500px] size-[600px] top-[774.06px]" data-name="Container" />;
}

function Container52() {
  return (
    <div className="h-[1174px] overflow-clip relative shrink-0 w-[1440px]" data-name="Container">
      <Container53 />
      <Container54 />
    </div>
  );
}

function Container56() {
  return <div className="absolute bg-[#2d8b57] h-px left-[470.11px] top-[17.4px] w-[48px]" data-name="Container" />;
}

function Text3() {
  return (
    <div className="absolute h-[19.5px] left-[530.11px] top-[8.15px] w-[79.763px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-[40.5px] text-[#2d8b57] text-[13px] text-center top-[0.6px] tracking-[3px] uppercase whitespace-nowrap">Precios</p>
    </div>
  );
}

function Container57() {
  return <div className="absolute bg-[#2d8b57] h-px left-[621.88px] top-[17.4px] w-[48px]" data-name="Container" />;
}

function Heading3() {
  return (
    <div className="absolute h-[51.713px] left-[40px] top-[51.65px] w-[1060px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[51.717px] left-[530.65px] text-[#1a2e23] text-[46.176px] text-center top-[0.6px] tracking-[-1px] whitespace-nowrap">Planes y Precios</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="absolute h-[63px] left-[310px] top-[119.36px] w-[520px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[31.5px] left-[260px] text-[#5a7a68] text-[18px] text-center top-[-1px] w-[520px]">Elige el plan que mejor se adapte a tus necesidades y las de tu familia.</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[39px] left-0 text-[#1a2e23] text-[26px] top-[-0.8px] whitespace-nowrap">Plan Gratuito</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[52px] relative shrink-0 w-[101.35px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[52px] left-0 text-[#1a2e23] text-[52px] top-[-0.6px] whitespace-nowrap">S/.0</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex h-[52px] items-end relative shrink-0 w-full" data-name="Container">
      <Text4 />
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[107px] items-start left-[32px] top-[32px] w-[392.8px]" data-name="Container">
      <Heading4 />
      <Container60 />
    </div>
  );
}

function Container61() {
  return <div className="absolute bg-[rgba(70,120,90,0.2)] h-px left-[32px] top-[163px] w-[392.8px]" data-name="Container" />;
}

function Paragraph18() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[21px] left-0 text-[#4a7a61] text-[14px] top-[-0.4px] tracking-[1.5px] uppercase whitespace-nowrap">¿Qué incluye?</p>
    </div>
  );
}

function CheckIcon() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[245.625px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Acceso completo a la plataforma</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon />
        <Text5 />
      </div>
    </div>
  );
}

function CheckIcon1() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[218.012px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Dashboard personal de salud</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon1 />
        <Text6 />
      </div>
    </div>
  );
}

function CheckIcon2() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[269.025px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Grupos familiares hasta 2 miembros</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon2 />
        <Text7 />
      </div>
    </div>
  );
}

function CheckIcon3() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[284.55px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Recomendaciones alimenticias con IA</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon3 />
        <Text8 />
      </div>
    </div>
  );
}

function CheckIcon4() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[241.038px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Plan alimenticio semanal básico</p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon4 />
        <Text9 />
      </div>
    </div>
  );
}

function CheckIcon5() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[270.563px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Historial de métricas del último mes</p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon5 />
        <Text10 />
      </div>
    </div>
  );
}

function CheckIcon6() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[279px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Chatbot nutricional (10 consultas/día)</p>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon6 />
        <Text11 />
      </div>
    </div>
  );
}

function CheckIcon7() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[213.975px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Biblioteca de recetas básicas</p>
    </div>
  );
}

function ListItem7() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon7 />
        <Text12 />
      </div>
    </div>
  );
}

function CheckIcon8() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[292.85px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Notificaciones recordatorio de comidas</p>
    </div>
  );
}

function ListItem8() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon8 />
        <Text13 />
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[298.5px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
      <ListItem4 />
      <ListItem5 />
      <ListItem6 />
      <ListItem7 />
      <ListItem8 />
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[335.5px] items-start left-[32px] top-[188px] w-[392.8px]" data-name="Container">
      <Paragraph18 />
      <List />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[#2d8b57] h-[56px] left-[32px] rounded-[16px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] top-[555.5px] w-[392.8px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Medium',sans-serif] font-medium leading-[24px] left-[197px] text-[16px] text-center text-white top-[16.4px] whitespace-nowrap">Comenzar Gratis</p>
    </div>
  );
}

function PlanCard() {
  return (
    <div className="absolute bg-[#f8f9fc] border-[1.6px] border-[rgba(0,0,0,0)] border-solid h-[646.7px] left-0 rounded-[24px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-0 w-[460px]" data-name="PlanCard">
      <Container59 />
      <Container61 />
      <Container62 />
      <Button3 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[39px] left-0 text-[#1a2e23] text-[26px] top-[-0.8px] whitespace-nowrap">Plan NutriPro</p>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[52px] relative shrink-0 w-[133.85px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[52px] left-0 text-[#1a2e23] text-[52px] top-[-0.6px] whitespace-nowrap">S/.50</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[32px] relative shrink-0 w-[57.163px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#5a7a68] text-[16px] top-[0.4px] whitespace-nowrap">/al mes</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex gap-[4px] h-[52px] items-end relative shrink-0 w-full" data-name="Container">
      <Text14 />
      <Text15 />
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[107px] items-start left-[32px] top-[32px] w-[392.8px]" data-name="Container">
      <Heading5 />
      <Container64 />
    </div>
  );
}

function Container65() {
  return <div className="absolute bg-[rgba(70,120,90,0.2)] h-px left-[32px] top-[163px] w-[392.8px]" data-name="Container" />;
}

function Paragraph19() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[21px] left-0 text-[#4a7a61] text-[14px] top-[-0.4px] tracking-[1.5px] uppercase whitespace-nowrap">¿Qué incluye?</p>
    </div>
  );
}

function CheckIcon9() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[224.9px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Todo lo del Plan gratuito, más:</p>
    </div>
  );
}

function ListItem9() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon9 />
        <Text16 />
      </div>
    </div>
  );
}

function CheckIcon10() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[361.925px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Grupos familiares ampliados (hasta 8 miembros)</p>
    </div>
  );
}

function ListItem10() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon10 />
        <Text17 />
      </div>
    </div>
  );
}

function CheckIcon11() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[217.788px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Chatbot nutricional ilimitado</p>
    </div>
  );
}

function ListItem11() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon11 />
        <Text18 />
      </div>
    </div>
  );
}

function CheckIcon12() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[317.663px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Historial completo de métricas y evolución</p>
    </div>
  );
}

function ListItem12() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon12 />
        <Text19 />
      </div>
    </div>
  );
}

function CheckIcon13() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[293.775px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Análisis comparativo semana a semana</p>
    </div>
  );
}

function ListItem13() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon13 />
        <Text20 />
      </div>
    </div>
  );
}

function CheckIcon14() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[237.038px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Exportación de reportes en PDF</p>
    </div>
  );
}

function ListItem14() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon14 />
        <Text21 />
      </div>
    </div>
  );
}

function CheckIcon15() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[303.95px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Recomendaciones por análisis de sangre</p>
    </div>
  );
}

function ListItem15() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon15 />
        <Text22 />
      </div>
    </div>
  );
}

function CheckIcon16() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[291.05px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Recetas premium con lista de compras</p>
    </div>
  );
}

function ListItem16() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon16 />
        <Text23 />
      </div>
    </div>
  );
}

function CheckIcon17() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="CheckIcon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_436)" id="CheckIcon">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #2D8B57)" fillOpacity="0.15" id="Vector" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" id="Vector_2" stroke="var(--stroke-0, #2D8B57)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs>
          <clipPath id="clip0_1_436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text24() {
  return (
    <div className="absolute h-[22.5px] left-[28px] top-0 w-[172.75px]" data-name="Text">
      <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[#2d4a38] text-[15px] top-[-1.4px] whitespace-nowrap">Soporte prioritario 24/7</p>
    </div>
  );
}

function ListItem17() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-[392.8px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <CheckIcon17 />
        <Text24 />
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[298.5px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem9 />
      <ListItem10 />
      <ListItem11 />
      <ListItem12 />
      <ListItem13 />
      <ListItem14 />
      <ListItem15 />
      <ListItem16 />
      <ListItem17 />
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[335.5px] items-start left-[32px] top-[188px] w-[392.8px]" data-name="Container">
      <Paragraph19 />
      <List1 />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[#2467b8] h-[56px] left-[32px] rounded-[16px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] top-[555.5px] w-[392.8px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Medium',sans-serif] font-medium leading-[24px] left-[196.39px] text-[16px] text-center text-white top-[16.4px] whitespace-nowrap">Suscribirse a NutriPro</p>
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute bg-[#2467b8] h-[32px] left-[153.4px] rounded-[26843500px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] top-[-16.25px] w-[150px]" data-name="Container">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-[20.21px] text-[13px] text-white top-[6.85px] tracking-[0.5px] whitespace-nowrap">⭐ Más Popular</p>
    </div>
  );
}

function PlanCard1() {
  return (
    <div className="absolute bg-[#83f0c1] border-[#2467b8] border-[1.6px] border-solid h-[646.7px] left-[500px] rounded-[24px] shadow-[0px_0px_0px_0px_#0a0a0a,0px_25px_50px_0px_rgba(0,0,0,0.25)] top-0 w-[460px]" data-name="PlanCard">
      <Container63 />
      <Container65 />
      <Container66 />
      <Button4 />
      <Container67 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute h-[646.7px] left-[90px] top-[246.36px] w-[960px]" data-name="Container">
      <PlanCard />
      <PlanCard1 />
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="absolute h-[21px] left-[40px] top-[933.06px] w-[1060px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[21px] left-[530.44px] text-[#7a9a88] text-[14px] text-center top-[-0.4px] whitespace-nowrap">Sin contratos. Cancela en cualquier momento. Precios en Soles peruanos (PEN).</p>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute h-[954.063px] left-[150px] top-[87px] w-[1140px]" data-name="Container">
      <Container56 />
      <Text3 />
      <Container57 />
      <Heading3 />
      <Paragraph17 />
      <Container58 />
      <Paragraph20 />
    </div>
  );
}

function TarifasSection() {
  return (
    <div className="bg-[#f4f9f6] content-stretch flex h-[1128px] items-center justify-between overflow-clip relative shrink-0 w-full" data-name="TarifasSection">
      <Container52 />
      <Container55 />
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute h-[33px] left-[60px] top-[7.5px] w-[75px]" data-name="Text">
      <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[33px] left-0 text-[22px] text-white top-[-0.6px] whitespace-nowrap">NutrIA</p>
    </div>
  );
}

function ImageNutrIaLogo() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Image (NutrIA Logo)">
      <div className="h-[43px] relative shrink-0 w-[44px]" data-name="nutrIA-removebg-preview 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[162.7%] left-[-29.5%] max-w-none top-[-14.79%] w-[158.68%]" src={imgNutrIaRemovebgPreview1} />
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute bg-[rgba(45,139,87,0.25)] content-stretch flex flex-col items-center justify-center left-0 overflow-clip pl-[-13.913px] pr-[-13.925px] pt-[-6.713px] rounded-[26843500px] size-[48px] top-0" data-name="Container">
      <ImageNutrIaLogo />
    </div>
  );
}

function Container71() {
  return (
    <div className="h-[48px] relative shrink-0 w-[235px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text25 />
        <Container72 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[95.2px] relative shrink-0 w-[235px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[23.8px] left-0 text-[14px] text-[rgba(255,255,255,0.55)] top-[0.2px] w-[235px]">Plataforma de nutrición inteligente impulsada por IA. Desarrollada por ConsultorIA, UPC 2026.</p>
      </div>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[19.5px] left-0 text-[13px] text-[rgba(255,255,255,0.6)] top-[0.6px] tracking-[1.5px] uppercase whitespace-nowrap">Síguenos</p>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p3d2e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.43182" />
        </g>
      </svg>
    </div>
  );
}

function ButtonFacebook() {
  return (
    <div className="bg-[rgba(45,139,87,0.25)] relative rounded-[14px] shrink-0 size-[40px]" data-name="Button - Facebook">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(45,139,87,0.4)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[11px] py-[0.8px] relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_433)" id="Icon">
          <path d={svgPaths.pa2cde80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.37931" />
        </g>
        <defs>
          <clipPath id="clip0_1_433">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ButtonInstagram() {
  return (
    <div className="bg-[rgba(45,139,87,0.25)] relative rounded-[14px] shrink-0 size-[40px]" data-name="Button - Instagram">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(45,139,87,0.4)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[10px] py-[0.8px] relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex gap-[12px] h-[40px] items-start relative shrink-0 w-full" data-name="Container">
      <ButtonFacebook />
      <ButtonInstagram />
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[71.5px] relative shrink-0 w-[235px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Paragraph22 />
        <Container74 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] h-[254.7px] items-start left-0 top-0 w-[235px]" data-name="Container">
      <Container71 />
      <Paragraph21 />
      <Container73 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[21px] relative shrink-0 w-[235px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[21px] left-0 text-[14px] text-[rgba(255,255,255,0.9)] top-[-0.4px] tracking-[1.5px] uppercase whitespace-nowrap">Navegación</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Sobre Nosotros</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Planes</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Testimonios</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Conócenos</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="h-[129.6px] relative shrink-0 w-[235px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative size-full">
        <Button5 />
        <Button6 />
        <Button7 />
        <Button8 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[254.7px] items-start left-[275px] top-0 w-[235px]" data-name="Container">
      <Heading6 />
      <List2 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[235px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[21px] left-0 text-[14px] text-[rgba(255,255,255,0.9)] top-[-0.4px] tracking-[1.5px] uppercase whitespace-nowrap">Ayuda</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Preguntas Frecuentes</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Soporte Técnico</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="h-[59.8px] relative shrink-0 w-[235px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative size-full">
        <Button9 />
        <Button10 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[254.7px] items-start left-[550px] top-0 w-[235px]" data-name="Container">
      <Heading7 />
      <List3 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[21px] relative shrink-0 w-[235px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[21px] left-0 text-[14px] text-[rgba(255,255,255,0.9)] top-[-0.4px] tracking-[1.5px] uppercase whitespace-nowrap">Legal</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Política de Privacidad</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Términos y Condiciones</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[24.9px] relative shrink-0 w-[235px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-0 text-[15px] text-[rgba(255,255,255,0.6)] top-px whitespace-nowrap">Información Legal</p>
      </div>
    </div>
  );
}

function List4() {
  return (
    <div className="h-[94.7px] relative shrink-0 w-[235px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative size-full">
        <Button11 />
        <Button12 />
        <Button13 />
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[254.7px] items-start left-[825px] top-0 w-[235px]" data-name="Container">
      <Heading8 />
      <List4 />
    </div>
  );
}

function Container69() {
  return (
    <div className="h-[254.7px] relative shrink-0 w-full" data-name="Container">
      <Container70 />
      <Container75 />
      <Container76 />
      <Container77 />
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col h-[366.7px] items-start pt-[56px] px-[40px] relative shrink-0 w-[1140px]" data-name="Container">
      <Container69 />
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[388.587px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[13px] text-[rgba(255,255,255,0.4)] top-[0.6px] whitespace-nowrap">© 2026 ConsultorIA — NutrIA. Todos los derechos reservados.</p>
      </div>
    </div>
  );
}

function Paragraph24() {
  return <div className="h-[19.5px] shrink-0 w-[182.15px]" data-name="Paragraph" />;
}

function Container79() {
  return (
    <div className="h-[59.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[40px] py-[20px] relative size-full">
          <Paragraph23 />
          <Paragraph24 />
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col h-[60.3px] items-start pt-[0.8px] relative shrink-0 w-[1140px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(45,139,87,0.15)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Container79 />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#1a2e23] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(45,139,87,0.2)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Container68 />
      <Container78 />
    </div>
  );
}

function App({ onNavigateToRegister }: { onNavigateToRegister?: () => void }) {
  return (
    <div className="absolute bg-[#f4f9f6] content-stretch flex flex-col items-start left-0 overflow-clip top-0" data-name="App">
      <div className="absolute h-[775px] left-0 top-[-32px] w-[1440px]" data-name="weight-loss-scale-with-centimeter-stethoscope-dumbbell-clipboard-pen-diet-concept 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[123.45%] left-[-0.02%] max-w-none top-0 w-[100.04%]" src={imgWeightLossScaleWithCentimeterStethoscopeDumbbellClipboardPenDietConcept1} />
        </div>
      </div>
      <MainHero onNavigateToRegister={onNavigateToRegister} />
      <AboutSection />
      <TestimoniosSection />
      <TarifasSection />
      <Footer />
    </div>
  );
}

function Text26() {
  return (
    <div className="absolute h-[42px] left-[76px] top-[11px] w-[92.463px]" data-name="Text">
      <p className="absolute font-['Alexandria:Bold',sans-serif] font-bold leading-[42px] left-0 text-[28px] text-left text-white top-[-0.8px] tracking-[-0.5px] whitespace-nowrap">NutrIA</p>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.18)] left-0 rounded-[26843500px] size-[64px] top-0" data-name="Container">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip pb-[1.6px] pl-[-16.025px] pr-[-16.038px] pt-[-6.9px] relative rounded-[inherit] size-full">
        <div className="relative shrink-0 size-[51px]" data-name="nutrIA-removebg-preview 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[159%] left-[-28.49%] max-w-none top-[-13.15%] w-[158.68%]" src={imgNutrIaRemovebgPreview1} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.6px] border-[rgba(255,255,255,0.55)] border-solid inset-0 pointer-events-none rounded-[26843500px] shadow-[0px_0px_0px_4px_rgba(255,255,255,0.1)]" />
    </div>
  );
}

function Container80() {
  return (
    <button className="block cursor-pointer h-[64px] relative shrink-0 w-[168.463px]" data-name="Container">
      <Text26 />
      <Container81 />
    </button>
  );
}

function Text27() {
  return <div className="absolute bg-white h-[2px] left-0 rounded-[26843500px] top-[24.5px] w-[67.863px]" data-name="Text" />;
}

function Button14() {
  return (
    <button className="absolute block h-[26.5px] left-0 top-0 w-[67.863px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:SemiBold',sans-serif] font-semibold leading-[22.5px] left-[34px] text-[15px] text-center text-white top-[-1.4px] whitespace-nowrap">Principal</p>
      <Text27 />
    </button>
  );
}

function Button15() {
  return (
    <button className="absolute block h-[26.5px] left-[99.86px] opacity-75 top-0 w-[113.813px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-[57px] text-[15px] text-center text-white top-[-1.4px] whitespace-nowrap">Sobre Nosotros</p>
    </button>
  );
}

function Button16() {
  return (
    <button className="absolute block h-[26.5px] left-[245.68px] opacity-75 top-0 w-[89.525px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-[45px] text-[15px] text-center text-white top-[-1.4px] whitespace-nowrap">Testimonios</p>
    </button>
  );
}

function Button17() {
  return (
    <button className="absolute block h-[26.5px] left-[367.2px] opacity-75 top-0 w-[49.125px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Alexandria:Regular',sans-serif] font-normal leading-[22.5px] left-[25px] text-[15px] text-center text-white top-[-1.4px] whitespace-nowrap">Planes</p>
    </button>
  );
}

function Container82() {
  return (
    <div className="cursor-pointer h-[26.5px] relative shrink-0 w-[416.325px]" data-name="Container">
      <Button14 />
      <Button15 />
      <Button16 />
      <Button17 />
    </div>
  );
}

function Button18({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#2467b8] content-stretch flex h-[42.5px] items-center px-[24px] py-[10px] relative rounded-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-[235.95px] hover:opacity-90 transition-opacity cursor-pointer" data-name="Button">
      <p className="font-['Alexandria:Medium',sans-serif] font-medium leading-[22.5px] relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">Iniciar Sesión / Registrate</p>
    </button>
  );
}

function Frame({ onNavigateToLogin }: { onNavigateToLogin?: () => void }) {
  return (
    <div className="content-stretch flex gap-[45px] items-center relative shrink-0">
      <Container82 />
      <Button18 onClick={onNavigateToLogin} />
    </div>
  );
}

function NavBar({ onNavigateToLogin }: { onNavigateToLogin?: () => void }) {
  return (
    <div className="bg-[#2d8b57] content-stretch flex h-[88px] items-center justify-between pointer-events-auto px-[40px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] sticky top-0 w-[1440px]" data-name="NavBar">
      <Container80 />
      <Frame onNavigateToLogin={onNavigateToLogin} />
    </div>
  );
}

interface LandingPageNUtriaProps {
  onNavigateToLogin?: () => void;
  onNavigateToRegister?: () => void;
}

export default function LandingPageNUtria({ onNavigateToLogin, onNavigateToRegister }: LandingPageNUtriaProps) {
  return (
    <div className="bg-white relative size-full" data-name="Landing page NUtria">
      <App onNavigateToRegister={onNavigateToRegister} />
      <div className="absolute bottom-0 h-[4268px] left-0 pointer-events-none top-0">
        <NavBar onNavigateToLogin={onNavigateToLogin} />
      </div>
    </div>
  );
}