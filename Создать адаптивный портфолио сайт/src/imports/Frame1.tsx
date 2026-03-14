import clsx from "clsx";
import svgPaths from "./svg-rlevnv3iqf";
import imgImage from "figma:asset/a6c71dfdf8a0c0a39ffa2b493c3bd04f225a2b3d.png";

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex items-center justify-between px-[16px] py-[8px] relative size-full">{children}</div>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon_drag">{children}</g>
      </svg>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative shrink-0 w-full", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[8px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function Helper2() {
  return (
    <Wrapper additionalClassNames="bg-[#1a1a1a] rounded-[6px]">
      <p className="flex-[1_0_0] font-['IBM_Plex_Mono_ExtraLight:Regular',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[12px] text-white">{`3D Иконки для коммуникаций `}</p>
    </Wrapper>
  );
}
type Text1Props = {
  text: string;
};

function Text1({ text }: Text1Props) {
  return (
    <div className="bg-[#2a2a2a] content-stretch flex items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[#6b7280] text-[14px]">{text}</p>
    </div>
  );
}

function IconDrag() {
  return (
    <Wrapper1>
      <path d="M5 8H19M5 12H12H19M5 16H19" id="Vector 5" stroke="var(--stroke-0, #9CA3AF)" strokeWidth="1.16667" />
    </Wrapper1>
  );
}

function Helper1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20.278px] left-[calc(50%+0.68px)] top-[calc(50%+0.68px)] w-[17.574px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5741 20.2778">
        <g id="Frame 19">
          <path d="M4.05557 2.70369V17.5741" id="Vector 7" stroke="var(--stroke-0, #9CA3AF)" strokeWidth="0.675926" />
          <path d={svgPaths.p23369300} id="Vector 6" stroke="var(--stroke-0, #9CA3AF)" strokeWidth="0.675926" />
        </g>
      </svg>
    </div>
  );
}

function Helper() {
  return (
    <div className="bg-[#282828] h-full relative shrink-0">
      <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-r-[0.5px] border-solid inset-0 pointer-events-none" />
      <Text text="3D Коммуникации" />
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex gap-[8px] h-full items-center px-[16px] py-[8px] relative">
        <div className="relative shrink-0 size-[20px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="icon_project">
              <path d={svgPaths.p29e8f000} id="Vector 2" stroke="var(--stroke-0, #999999)" strokeWidth="0.8" />
              <path d={svgPaths.p1bdfc580} id="Vector 3" stroke="var(--stroke-0, #999999)" strokeWidth="0.8" />
              <path d={svgPaths.p25867780} id="Vector 4" stroke="var(--stroke-0, #999999)" strokeWidth="0.8" />
            </g>
          </svg>
        </div>
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">{text}</p>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#282828] relative size-full">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1440px]">
        <div className="bg-[#282828] relative shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center justify-between px-[20px] py-[8px] relative w-full">
              <div className="content-stretch flex gap-[64px] items-center relative shrink-0 w-[934px]">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                  <div className="relative shrink-0 size-[30px]" data-name="logo">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                      <g id="logo">
                        <path d={svgPaths.p15f07540} id="Vector 1" stroke="var(--stroke-0, #FF4D00)" strokeWidth="2.71429" />
                      </g>
                    </svg>
                  </div>
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#ff4d00] text-[14px] text-center whitespace-nowrap">Gonchar Yurii Portfolio</p>
                </div>
                <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[18px] items-center leading-[normal] not-italic relative shrink-0 text-[#b9babd] text-[12px] text-center whitespace-nowrap">
                  <p className="relative shrink-0">Файл</p>
                  <p className="relative shrink-0">Правка</p>
                  <p className="relative shrink-0">Создать</p>
                  <p className="relative shrink-0">Выбор</p>
                  <p className="relative shrink-0">Файл</p>
                </div>
              </div>
              <div className="bg-[#1a1a1a] content-stretch flex gap-[5px] items-center px-[12px] py-[4px] relative shrink-0">
                <div className="relative shrink-0 size-[11px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
                    <circle cx="5.5" cy="5.5" fill="var(--fill-0, #1F733E)" id="Ellipse 1" r="5.5" />
                  </svg>
                </div>
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#b9babd] text-[12px] text-center tracking-[-0.72px] whitespace-nowrap">LIVE PREVIEW</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center justify-end relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px h-[693px] items-start min-h-px min-w-px relative">
            <div className="bg-[#222] content-stretch flex h-[36px] items-center relative shrink-0 w-full">
              <div className="flex flex-row items-center self-stretch">
                <div className="bg-[#323232] h-full relative shrink-0">
                  <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-l-[0.5px] border-r-[0.5px] border-solid inset-0 pointer-events-none" />
                  <Text text="3D Коммуникации" />
                </div>
              </div>
              <div className="flex flex-row items-center self-stretch">
                <Helper />
              </div>
              <div className="flex flex-row items-center self-stretch">
                <Helper />
              </div>
            </div>
            <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="image">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
            </div>
            <div className="bg-[#222] h-[48px] relative shrink-0 w-full">
              <div className="flex flex-row items-center size-full">
                <div className="content-stretch flex gap-[16px] items-center px-[20px] relative size-full">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                    <div className="relative shrink-0 size-[24.333px]">
                      <Helper1 />
                    </div>
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="flex-none rotate-180">
                        <div className="relative size-[24.333px]">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20.278px] left-1/2 top-[calc(50%+0.68px)] w-[10.815px]">
                            <div className="absolute inset-[0_0_0_-18.75%]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8427 20.2778">
                                <g id="Frame 19">
                                  <path d={svgPaths.p3d0a3500} fill="var(--fill-0, #D1D5DB)" id="Vector 6" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="flex-none rotate-180">
                        <div className="relative size-[24.333px]">
                          <Helper1 />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#d9d9d9] flex-[1_0_0] h-[2px] min-h-px min-w-px" />
                  <div className="bg-[#1a1a1a] content-stretch flex items-center px-[12px] py-[4px] relative shrink-0">
                    <p className="font-['IBM_Plex_Mono_ExtraLight:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">01/02 slide</p>
                  </div>
                  <div className="absolute bg-[#d9d9d9] h-[16px] left-[125px] rounded-[2px] top-[13px] w-[8px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center relative shrink-0 w-[576px]">
            <div className="content-stretch flex flex-[1_0_0] flex-col h-[693px] items-start min-h-px min-w-px relative">
              <div className="bg-[#323232] h-[36px] relative shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-r-[0.5px] border-solid inset-0 pointer-events-none" />
                <Wrapper2>
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-white uppercase whitespace-nowrap">Object Manager</p>
                  <IconDrag />
                </Wrapper2>
              </div>
              <div className="bg-[#252525] flex-[1_0_0] min-h-px min-w-px relative w-full">
                <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-r-[0.5px] border-solid inset-0 pointer-events-none" />
                <div className="content-stretch flex flex-col gap-[8px] items-start p-[20px] relative size-full">
                  <div className="bg-[#1a1a1a] relative rounded-[6px] shrink-0 w-full">
                    <div className="content-stretch flex gap-[8px] items-start p-[8px] relative w-full">
                      <Wrapper1>
                        <rect fill="var(--fill-0, #482415)" height="24" rx="6" width="24" />
                        <path d="M5 8H19M5 12H12H19M5 16H19" id="Vector 5" stroke="var(--stroke-0, #FF4D00)" strokeWidth="1.16667" />
                      </Wrapper1>
                      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-h-px min-w-px not-italic relative text-[16px] text-white">{`3D Иконки для коммуникаций `}</p>
                    </div>
                  </div>
                  <Wrapper additionalClassNames="bg-[#2a2a2a]">
                    <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-h-px min-w-px not-italic relative text-[14px] text-white">Набор для иконок МТС для коммуникаций с пользоватлеями и донеения вадной информации в интенете</p>
                  </Wrapper>
                </div>
              </div>
              <div className="bg-[#323232] h-[36px] relative shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-r-[0.5px] border-solid border-t-[0.5px] inset-0 pointer-events-none" />
                <Wrapper2>
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">ATTRIBUTES</p>
                  <IconDrag />
                </Wrapper2>
              </div>
              <div className="bg-[#2a2a2a] flex-[1_0_0] min-h-px min-w-px relative w-full">
                <div aria-hidden="true" className="absolute border-b-[0.5px] border-black border-r-[0.5px] border-solid inset-0 pointer-events-none" />
                <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <Text1 text="Заказчик" />
                    <Helper2 />
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <Text1 text="Цель" />
                    <Helper2 />
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <Text1 text="Сроки" />
                    <Helper2 />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}