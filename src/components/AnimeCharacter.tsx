import {
  BACKGROUND_OPTIONS,
  EYE_COLORS,
  HAIR_STYLE_OPTIONS,
  SKIN_TONES,
} from '../data/avatars';
import type { CharacterSettings } from '../types';

interface AnimeCharacterProps {
  character: CharacterSettings;
  variant?: 'full' | 'portrait';
  showBackground?: boolean;
  className?: string;
}

const OUTLINE = '#5C403A';

export function AnimeCharacter({
  character,
  variant = 'full',
  showBackground = true,
  className = '',
}: AnimeCharacterProps) {
  const skin = SKIN_TONES.find((s) => s.id === character.skinToneId) ?? SKIN_TONES[0];
  const eye = EYE_COLORS.find((e) => e.id === character.eyeColorId) ?? EYE_COLORS[0];
  const hair = HAIR_STYLE_OPTIONS.find((h) => h.id === character.hairStyleId) ?? HAIR_STYLE_OPTIONS[0];
  const bg = BACKGROUND_OPTIONS.find((b) => b.id === character.backgroundId) ?? BACKGROUND_OPTIONS[0];

  const has = (id: string) => character.accessoryIds.includes(id);
  const viewBox = variant === 'portrait' ? '48 18 144 144' : '0 0 240 340';
  const uniqueId = `ch-${character.backgroundId}-${character.hairStyleId}-${variant}`;

  const renderBackground = () => {
    if (!showBackground) return null;
    const isDots = character.backgroundId === 'stationery-dots';
    return (
      <g>
        <defs>
          <linearGradient id={`${uniqueId}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bg.swatch} />
            <stop offset="100%" stopColor={bg.secondarySwatch} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="240" height="340" fill={`url(#${uniqueId}-bg)`} />

        {/* Soft decorative ambient glow */}
        <circle cx="120" cy="145" r="88" fill="#FFFFFF" opacity="0.45" />

        {character.backgroundId === 'blush-cloud' && (
          <g opacity="0.88">
            <path d="M22 72 H68 C74 72 78 68 78 62 C78 57 74 53 69 53 C66 47 60 44 53 44 C45 44 39 49 38 56 C30 56 22 61 22 67 Z" fill="#FFFFFF" />
            <path d="M168 96 H212 C218 96 221 92 221 87 C221 82 217 79 212 79 C210 73 204 70 198 70 C191 70 186 74 185 80 C176 80 168 85 168 91 Z" fill="#FFFFFF" />
            <path d="M44 108 L46 114 L52 116 L46 118 L44 124 L42 118 L36 116 L42 114 Z" fill="#F2C96B" />
            <path d="M196 48 L198 53 L203 55 L198 57 L196 62 L194 57 L189 55 L194 53 Z" fill="#F2C96B" />
            <ellipse cx="120" cy="306" rx="68" ry="12" fill="#E8B8C9" opacity="0.35" />
          </g>
        )}

        {character.backgroundId === 'lavender-sky' && (
          <g opacity="0.9">
            <circle cx="48" cy="58" r="16" fill="#FFF8E8" />
            <circle cx="55" cy="53" r="13" fill={bg.swatch} />
            <path d="M188 64 L191 71 L198 74 L191 77 L188 84 L185 77 L178 74 L185 71 Z" fill="#F5D376" />
            <path d="M42 150 L44 155 L49 157 L44 159 L42 164 L40 159 L35 157 L40 155 Z" fill="#FFFFFF" />
            <circle cx="204" cy="134" r="3" fill="#FFFFFF" />
            <circle cx="176" cy="40" r="2.5" fill="#FFFFFF" />
            <ellipse cx="120" cy="306" rx="68" ry="12" fill="#B9A6DB" opacity="0.3" />
          </g>
        )}

        {character.backgroundId === 'peach-tea' && (
          <g opacity="0.9">
            <circle cx="192" cy="54" r="28" fill="#FFF3DC" opacity="0.85" />
            <ellipse cx="44" cy="70" rx="7" ry="3.5" transform="rotate(-32 44 70)" fill="#F4B6C9" />
            <ellipse cx="64" cy="112" rx="6" ry="3" transform="rotate(24 64 112)" fill="#F4B6C9" />
            <ellipse cx="198" cy="138" rx="7" ry="3.5" transform="rotate(-18 198 138)" fill="#F4B6C9" />
            <ellipse cx="174" cy="172" rx="5.5" ry="2.8" transform="rotate(35 174 172)" fill="#F7C9D7" />
            <ellipse cx="120" cy="306" rx="68" ry="12" fill="#DFAF96" opacity="0.3" />
          </g>
        )}

        {character.backgroundId === 'study-desk' && (
          <g opacity="0.92">
            {/* Soft sunlit window frame */}
            <rect x="22" y="28" width="66" height="90" rx="8" fill="#FFFFFF" opacity="0.72" stroke="#E4C6BA" strokeWidth="2" />
            <line x1="55" y1="28" x2="55" y2="118" stroke="#E4C6BA" strokeWidth="2" />
            <line x1="22" y1="73" x2="88" y2="73" stroke="#E4C6BA" strokeWidth="2" />
            {/* Tiny shelf books */}
            <rect x="172" y="138" width="44" height="8" rx="2" fill="#C99D8C" />
            <rect x="176" y="114" width="9" height="24" rx="1.5" fill="#F4C6D7" stroke={OUTLINE} strokeWidth="0.7" />
            <rect x="186" y="119" width="8" height="19" rx="1.5" fill="#E9E0F5" stroke={OUTLINE} strokeWidth="0.7" />
            <rect x="195" y="116" width="9" height="22" rx="1.5" fill="#CFE5DB" stroke={OUTLINE} strokeWidth="0.7" />
            <ellipse cx="120" cy="306" rx="70" ry="12" fill="#D5B0A6" opacity="0.32" />
          </g>
        )}

        {character.backgroundId === 'sage-garden' && (
          <g opacity="0.9">
            <path d="M24 106 C38 92 52 94 58 108 C42 114 30 114 24 106 Z" fill="#A9CFB9" />
            <path d="M184 88 C196 76 212 78 216 92 C202 98 190 96 184 88 Z" fill="#A9CFB9" />
            <circle cx="46" cy="64" r="5" fill="#FFFFFF" />
            <circle cx="52" cy="59" r="5" fill="#FFFFFF" />
            <circle cx="40" cy="59" r="5" fill="#FFFFFF" />
            <circle cx="46" cy="59" r="3" fill="#F2CA69" />
            <circle cx="192" cy="148" r="5" fill="#F7DCE5" />
            <circle cx="198" cy="143" r="5" fill="#F7DCE5" />
            <circle cx="192" cy="143" r="2.8" fill="#F2CA69" />
            <ellipse cx="120" cy="306" rx="68" ry="12" fill="#9BC3AE" opacity="0.3" />
          </g>
        )}

        {isDots && (
          <g opacity="0.8">
            {Array.from({ length: 8 }).map((_, row) =>
              Array.from({ length: 7 }).map((__, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={24 + col * 32}
                  cy={24 + row * 40}
                  r="2"
                  fill="#DEC0C9"
                />
              )),
            )}
            <rect x="-8" y="18" width="60" height="14" rx="2" transform="rotate(-24 18 24)" fill="#F4C6D7" opacity="0.7" />
            <rect x="188" y="20" width="60" height="14" rx="2" transform="rotate(24 218 24)" fill="#E9E0F5" opacity="0.8" />
            <ellipse cx="120" cy="306" rx="68" ry="12" fill="#D9B9C3" opacity="0.3" />
          </g>
        )}
      </g>
    );
  };

  const renderBackHair = () => {
    const main = hair.swatch;
    const shade = hair.secondarySwatch;
    switch (character.hairStyleId) {
      case 'long-brown':
      case 'long-black':
        return (
          <g stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
            <path
              d="M72 78 C64 118 62 178 68 232 C82 238 100 232 108 228 L132 228 C142 234 158 238 172 232 C178 178 176 118 168 78 C164 46 144 30 120 30 C96 30 76 46 72 78 Z"
              fill={main}
            />
            <path
              d="M78 110 C75 152 75 190 80 222"
              stroke={shade}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M162 110 C165 152 165 190 160 222"
              stroke={shade}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
          </g>
        );
      case 'twin-tails':
        return (
          <g stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
            {/* Left twin tail */}
            <path
              d="M76 74 C52 78 40 112 42 152 C43 176 50 198 62 206 C62 184 64 166 72 146 C74 128 80 100 80 86 Z"
              fill={main}
            />
            <ellipse cx="75" cy="82" rx="7" ry="6" fill="#F0A4BE" />
            {/* Right twin tail */}
            <path
              d="M164 74 C188 78 200 112 198 152 C197 176 190 198 178 206 C178 184 176 166 168 146 C166 128 160 100 160 86 Z"
              fill={main}
            />
            <ellipse cx="165" cy="82" rx="7" ry="6" fill="#F0A4BE" />
            {/* Base crown back */}
            <path
              d="M75 78 C75 46 95 30 120 30 C145 30 165 46 165 78 C165 110 156 126 146 130 L94 130 C84 126 75 110 75 78 Z"
              fill={main}
            />
          </g>
        );
      case 'ponytail':
        return (
          <g stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
            {/* Flowing right-side ponytail */}
            <path
              d="M156 64 C182 64 200 94 198 134 C196 158 186 178 172 186 C175 162 174 136 166 116 C160 102 152 90 150 80 Z"
              fill={main}
            />
            <circle cx="155" cy="70" r="8" fill="#EFAFC6" />
            <path
              d="M74 78 C74 46 95 30 120 30 C145 30 166 46 166 78 C166 110 154 126 146 130 L94 130 C86 126 74 110 74 78 Z"
              fill={main}
            />
          </g>
        );
      case 'wavy':
        return (
          <g stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
            <path
              d="M72 78 C64 102 74 122 64 148 C56 168 64 194 74 206 C86 212 96 204 104 200 L136 200 C144 204 154 212 166 206 C176 194 184 168 176 148 C166 122 176 102 168 78 C164 46 144 30 120 30 C96 30 76 46 72 78 Z"
              fill={main}
            />
            <path d="M74 138 Q66 160 76 184" stroke={shade} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.5" />
            <path d="M166 138 Q174 160 164 184" stroke={shade} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.5" />
          </g>
        );
      case 'short-brown':
      default:
        return (
          <g stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
            <path
              d="M73 80 C68 106 68 128 79 140 C86 144 94 142 100 138 L140 138 C146 142 154 144 161 140 C172 128 172 106 167 80 C164 46 145 30 120 30 C95 30 76 46 73 80 Z"
              fill={main}
            />
          </g>
        );
    }
  };

  const renderLegsAndShoes = () => {
    const legSkin = skin.swatch;
    const isTrousers = character.outfitMode === 'separates' && character.bottomId === 'casual-trousers';

    const shoeCfg = (() => {
      switch (character.shoeId) {
        case 'pink-shoes':
          return { main: '#EB9BB6', sole: '#FFF8F0', sock: '#FFFDFB', strap: '#C96688', style: 'maryjane' };
        case 'white-sneakers':
          return { main: '#FFFDFB', sole: '#F4C6D7', sock: '#FAF6F2', strap: '#E99EB8', style: 'sneaker' };
        case 'brown-shoes':
          return { main: '#96684E', sole: '#5E423D', sock: '#F6E8D8', strap: '#744D38', style: 'boot' };
        case 'school-shoes':
        default:
          return { main: '#5E423D', sole: '#3E2B28', sock: '#FFFDFB', strap: '#4B332F', style: 'loafer' };
      }
    })();

    return (
      <g>
        {/* Legs (hidden behind wide trousers when wearing trousers) */}
        {!isTrousers && (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M98 214 L96 286 L112 286 L114 214 Z" fill={legSkin} />
            <path d="M126 214 L128 286 L144 286 L142 214 Z" fill={legSkin} />
            {/* Cute subtle knee blush */}
            <ellipse cx="105" cy="248" rx="4.5" ry="2.2" fill="#EFA89E" opacity="0.35" stroke="none" />
            <ellipse cx="135" cy="248" rx="4.5" ry="2.2" fill="#EFA89E" opacity="0.35" stroke="none" />
            {/* Socks */}
            <path d="M96 266 L96 288 L112 288 L112 266 Z" fill={shoeCfg.sock} />
            <path d="M128 266 L128 288 L144 288 L144 266 Z" fill={shoeCfg.sock} />
            <path d="M95 268 Q104 271 113 268" stroke="#E9D6DE" strokeWidth="1.8" fill="none" />
            <path d="M127 268 Q136 271 145 268" stroke="#E9D6DE" strokeWidth="1.8" fill="none" />
          </g>
        )}

        {/* Shoes */}
        <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
          {/* Left shoe */}
          <path d="M90 286 C90 278 104 278 113 284 C116 287 115 299 109 301 L91 301 C86 301 86 293 90 286 Z" fill={shoeCfg.main} />
          <path d="M88 298 H114 V302 C114 304 112 305 110 305 H92 C89 305 88 303 88 301 Z" fill={shoeCfg.sole} />
          {/* Right shoe */}
          <path d="M150 286 C150 278 136 278 127 284 C124 287 125 299 131 301 L149 301 C154 301 154 293 150 286 Z" fill={shoeCfg.main} />
          <path d="M126 298 H152 V302 C152 304 150 305 148 305 H130 C127 305 126 303 126 301 Z" fill={shoeCfg.sole} />

          {/* Style details */}
          {shoeCfg.style === 'maryjane' && (
            <>
              <line x1="92" y1="289" x2="112" y2="289" stroke={shoeCfg.strap} strokeWidth="2.6" />
              <line x1="128" y1="289" x2="148" y2="289" stroke={shoeCfg.strap} strokeWidth="2.6" />
              <circle cx="102" cy="289" r="2" fill="#F5D376" stroke={OUTLINE} strokeWidth="0.8" />
              <circle cx="138" cy="289" r="2" fill="#F5D376" stroke={OUTLINE} strokeWidth="0.8" />
            </>
          )}
          {shoeCfg.style === 'sneaker' && (
            <>
              <line x1="96" y1="285" x2="108" y2="289" stroke={shoeCfg.strap} strokeWidth="2" />
              <line x1="132" y1="289" x2="144" y2="285" stroke={shoeCfg.strap} strokeWidth="2" />
              <circle cx="96" cy="292" r="1.4" fill="#C55779" stroke="none" />
              <circle cx="144" cy="292" r="1.4" fill="#C55779" stroke="none" />
            </>
          )}
          {shoeCfg.style === 'boot' && (
            <>
              <path d="M94 274 H112 V287 H94 Z" fill={shoeCfg.main} />
              <path d="M128 274 H146 V287 H128 Z" fill={shoeCfg.main} />
              <line x1="100" y1="278" x2="106" y2="278" stroke="#F6E8D8" strokeWidth="1.6" />
              <line x1="134" y1="278" x2="140" y2="278" stroke="#F6E8D8" strokeWidth="1.6" />
            </>
          )}
        </g>
      </g>
    );
  };

  const renderBottom = () => {
    if (character.outfitMode === 'dress') return null;

    switch (character.bottomId) {
      case 'pleated-pink':
        return (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
            <path d="M91 196 H149 L164 242 Q120 250 76 242 Z" fill="#EFAFC6" />
            <path d="M84 234 Q120 241 156 234" stroke="#FFF8F0" strokeWidth="4" fill="none" />
            <line x1="103" y1="196" x2="96" y2="244" stroke="#D188A4" strokeWidth="1.8" />
            <line x1="120" y1="196" x2="120" y2="246" stroke="#D188A4" strokeWidth="1.8" />
            <line x1="137" y1="196" x2="144" y2="244" stroke="#D188A4" strokeWidth="1.8" />
          </g>
        );
      case 'lavender-skirt':
        return (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
            <path d="M91 196 H149 L164 242 Q120 250 76 242 Z" fill="#CFC0E8" />
            <path d="M84 234 Q120 241 156 234" stroke="#FFF8F0" strokeWidth="3.5" fill="none" />
            <line x1="103" y1="196" x2="96" y2="244" stroke="#A792CE" strokeWidth="1.8" />
            <line x1="120" y1="196" x2="120" y2="246" stroke="#A792CE" strokeWidth="1.8" />
            <line x1="137" y1="196" x2="144" y2="244" stroke="#A792CE" strokeWidth="1.8" />
          </g>
        );
      case 'casual-trousers':
        return (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
            <path d="M91 196 H149 L154 282 H127 L120 226 L113 282 H86 Z" fill="#D7C3B4" />
            <rect x="85" y="274" width="29" height="9" rx="2" fill="#C4AD9C" />
            <rect x="126" y="274" width="29" height="9" rx="2" fill="#C4AD9C" />
            <line x1="120" y1="196" x2="120" y2="226" stroke="#B29785" strokeWidth="1.8" />
          </g>
        );
      case 'shorts':
        return (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
            <path d="M91 196 H149 L156 234 H126 L120 218 L114 234 H84 Z" fill="#B99888" />
            <line x1="120" y1="196" x2="120" y2="218" stroke="#967465" strokeWidth="1.8" />
            <circle cx="115" cy="204" r="2.2" fill="#FFF8F0" />
            <circle cx="125" cy="204" r="2.2" fill="#FFF8F0" />
          </g>
        );
      case 'school-skirt':
      default:
        return (
          <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
            <path d="M91 196 H149 L164 242 Q120 250 76 242 Z" fill="#6E514B" />
            <path d="M84 234 Q120 241 156 234" stroke="#F4C6D7" strokeWidth="3.2" fill="none" />
            <line x1="103" y1="196" x2="96" y2="244" stroke="#533B36" strokeWidth="1.8" />
            <line x1="120" y1="196" x2="120" y2="246" stroke="#533B36" strokeWidth="1.8" />
            <line x1="137" y1="196" x2="144" y2="244" stroke="#533B36" strokeWidth="1.8" />
          </g>
        );
    }
  };

  const renderTop = () => {
    if (character.outfitMode === 'dress') return null;

    const arms = (sleeveFill: string, cuffFill?: string) => (
      <g stroke={OUTLINE} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        {/* Left & right hands */}
        <circle cx="71" cy="204" r="7.5" fill={skin.swatch} />
        <circle cx="169" cy="204" r="7.5" fill={skin.swatch} />
        {/* Sleeves */}
        <path d="M92 146 L76 154 L64 198 L81 201 L91 168 Z" fill={sleeveFill} />
        <path d="M148 146 L164 154 L176 198 L159 201 L149 168 Z" fill={sleeveFill} />
        {cuffFill && (
          <>
            <rect x="64" y="191" width="17" height="7" rx="3" transform="rotate(14 72 194)" fill={cuffFill} />
            <rect x="159" y="191" width="17" height="7" rx="3" transform="rotate(-14 168 194)" fill={cuffFill} />
          </>
        )}
      </g>
    );

    const collarAndBow = (bowColor: string) => (
      <g stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round">
        <path d="M104 140 L120 156 L108 159 L98 146 Z" fill="#FFFDFB" />
        <path d="M136 140 L120 156 L132 159 L142 146 Z" fill="#FFFDFB" />
        <path d="M120 154 L110 163 L114 169 L120 161 L126 169 L130 163 Z" fill={bowColor} />
        <circle cx="120" cy="155" r="3" fill={bowColor} />
      </g>
    );

    switch (character.topId) {
      case 'lavender-sweater':
        return (
          <g>
            {arms('#FFFDFB', '#D6C6EE')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M91 144 H149 L152 204 H88 Z" fill="#D6C6EE" />
              <path d="M88 196 H152 V204 H88 Z" fill="#C4B0E3" />
              <path d="M105 144 L120 166 L135 144 Z" fill="#FFFDFB" />
            </g>
            {collarAndBow('#7F63AA')}
          </g>
        );
      case 'white-shirt':
        return (
          <g>
            {arms('#FFFDFB', '#F4C6D7')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M91 144 H149 L152 204 H88 Z" fill="#FFFDFB" />
              <path d="M94 144 L120 172 L146 144" fill="#F7DCE5" />
              <line x1="120" y1="170" x2="120" y2="203" stroke="#E5D5D9" strokeWidth="1.5" />
              <circle cx="120" cy="180" r="1.8" fill="#C55779" stroke="none" />
              <circle cx="120" cy="192" r="1.8" fill="#C55779" stroke="none" />
            </g>
            {collarAndBow('#C55779')}
          </g>
        );
      case 'cream-cardigan':
        return (
          <g>
            {arms('#F6E8D8', '#E9D3BD')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M91 144 H149 L153 205 H87 Z" fill="#F6E8D8" />
              {/* Inner blush shirt */}
              <path d="M107 144 H133 L130 205 H110 Z" fill="#F4C6D7" />
              {/* Cardigan buttons */}
              <circle cx="106" cy="170" r="2.3" fill="#9D7361" />
              <circle cx="106" cy="182" r="2.3" fill="#9D7361" />
              <circle cx="106" cy="194" r="2.3" fill="#9D7361" />
              {/* Tiny pockets */}
              <rect x="92" y="182" width="11" height="10" rx="2" fill="#EBD7C3" strokeWidth="1.4" />
              <rect x="137" y="182" width="11" height="10" rx="2" fill="#EBD7C3" strokeWidth="1.4" />
            </g>
          </g>
        );
      case 'pink-hoodie':
        return (
          <g>
            {arms('#F3C2D2', '#E5A8BE')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M89 144 H151 L154 206 H86 Z" fill="#F3C2D2" />
              <path d="M86 198 H154 V206 H86 Z" fill="#E5A8BE" />
              {/* Hood rim */}
              <path d="M98 142 Q120 160 142 142 Q132 134 120 135 Q108 134 98 142 Z" fill="#FAE4EC" />
              {/* Drawstrings */}
              <line x1="112" y1="152" x2="111" y2="171" stroke="#FFFDFB" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="128" y1="152" x2="129" y2="171" stroke="#FFFDFB" strokeWidth="2.6" strokeLinecap="round" />
              {/* Front pocket */}
              <path d="M101 180 H139 L142 197 H98 Z" fill="#E9B1C5" strokeWidth="1.6" />
            </g>
          </g>
        );
      case 'blue-shirt':
        return (
          <g>
            {arms('#C9DDF0', '#F7FAFE')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M91 144 H149 L152 204 H88 Z" fill="#C9DDF0" />
              <path d="M104 140 L120 156 L108 160 L98 146 Z" fill="#F7FAFE" />
              <path d="M136 140 L120 156 L132 160 L142 146 Z" fill="#F7FAFE" />
              <line x1="120" y1="156" x2="120" y2="203" stroke="#6386AD" strokeWidth="1.5" />
              <circle cx="120" cy="170" r="2" fill="#FFFDFB" />
              <circle cx="120" cy="184" r="2" fill="#FFFDFB" />
              <rect x="131" y="164" width="12" height="12" rx="2" fill="#B5CEE8" strokeWidth="1.4" />
            </g>
          </g>
        );
      case 'winter-sweater':
        return (
          <g>
            {arms('#EED6CB', '#F7DCE5')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M88 144 H152 L155 206 H85 Z" fill="#EED6CB" />
              {/* Cozy turtleneck */}
              <rect x="103" y="132" width="34" height="16" rx="7" fill="#F7DCE5" />
              <line x1="112" y1="134" x2="112" y2="146" stroke="#E0BAC8" strokeWidth="1.4" />
              <line x1="120" y1="134" x2="120" y2="146" stroke="#E0BAC8" strokeWidth="1.4" />
              <line x1="128" y1="134" x2="128" y2="146" stroke="#E0BAC8" strokeWidth="1.4" />
              {/* Knit stripe */}
              <path d="M90 174 H150" stroke="#C87E95" strokeWidth="4.5" strokeDasharray="6 4" />
              <path d="M88 197 H152 V206 H88 Z" fill="#E4C4B6" />
            </g>
          </g>
        );
      case 'pink-sweater':
      default:
        return (
          <g>
            {arms('#F4C6D7', '#FFF8F0')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M91 144 H149 L152 204 H88 Z" fill="#F4C6D7" />
              <path d="M88 196 H152 V204 H88 Z" fill="#E5ADC3" />
              <path d="M106 144 Q120 158 134 144" fill="#FFF8F0" />
              <line x1="102" y1="170" x2="102" y2="194" stroke="#E5B1C5" strokeWidth="1.6" />
              <line x1="138" y1="170" x2="138" y2="194" stroke="#E5B1C5" strokeWidth="1.6" />
            </g>
            {collarAndBow('#C86485')}
          </g>
        );
    }
  };

  const renderDress = () => {
    if (character.outfitMode !== 'dress') return null;

    const arms = (sleeveFill: string, cuffFill = '#FFFDFB') => (
      <g stroke={OUTLINE} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="71" cy="202" r="7.5" fill={skin.swatch} />
        <circle cx="169" cy="202" r="7.5" fill={skin.swatch} />
        <path d="M92 146 L76 154 L64 196 L81 199 L91 168 Z" fill={sleeveFill} />
        <path d="M148 146 L164 154 L176 196 L159 199 L149 168 Z" fill={sleeveFill} />
        <rect x="64" y="190" width="17" height="6" rx="3" transform="rotate(14 72 193)" fill={cuffFill} />
        <rect x="159" y="190" width="17" height="6" rx="3" transform="rotate(-14 168 193)" fill={cuffFill} />
      </g>
    );

    switch (character.dressId) {
      case 'lavender-dress':
        return (
          <g>
            {arms('#D8C8F0', '#FFFDFB')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M92 144 H148 L145 190 L166 250 Q120 260 74 250 L95 190 Z" fill="#D8C8F0" />
              <path d="M82 242 Q120 250 158 242" stroke="#FFFDFB" strokeWidth="4" fill="none" />
              {/* Waist ribbon belt */}
              <rect x="93" y="185" width="54" height="8" rx="4" fill="#9E84C9" />
              <circle cx="120" cy="189" r="3.5" fill="#FFF8F0" />
              {/* Collar */}
              <path d="M104 140 L120 156 L108 159 L98 146 Z" fill="#FFFDFB" />
              <path d="M136 140 L120 156 L132 159 L142 146 Z" fill="#FFFDFB" />
            </g>
          </g>
        );
      case 'floral-dress':
        return (
          <g>
            {arms('#FFF5EB', '#F4C6D7')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M92 144 H148 L145 190 L168 252 Q120 262 72 252 L95 190 Z" fill="#FFF5EB" />
              <rect x="93" y="185" width="54" height="7" rx="3.5" fill="#F4C6D7" />
              <path d="M105 144 Q120 158 135 144" fill="#F9D9C5" />
              {/* Delicate floral prints */}
              {[
                [108, 170],
                [134, 168],
                [98, 214],
                [122, 208],
                [144, 218],
                [88, 236],
                [114, 234],
                [138, 240],
                [154, 234],
              ].map(([cx, cy], i) => (
                <g key={i} stroke="none">
                  <circle cx={cx} cy={cy} r="3.8" fill={i % 2 === 0 ? '#F4B6C9' : '#DFCEF5'} />
                  <circle cx={cx} cy={cy} r="1.5" fill="#F1C96B" />
                </g>
              ))}
            </g>
          </g>
        );
      case 'winter-dress':
        return (
          <g>
            {arms('#C98A9E', '#F6E8D8')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M90 144 H150 L147 190 L165 250 Q120 260 75 250 L93 190 Z" fill="#C98A9E" />
              <rect x="103" y="132" width="34" height="16" rx="7" fill="#F6E8D8" />
              <path d="M84 240 Q120 248 156 240" stroke="#F6E8D8" strokeWidth="6" fill="none" strokeDasharray="8 4" />
              <path d="M120 158 L110 166 L114 172 L120 164 L126 172 L130 166 Z" fill="#6E514B" />
            </g>
          </g>
        );
      case 'pink-dress':
      default:
        return (
          <g>
            {arms('#FFFDFB', '#F4C6D7')}
            <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
              <path d="M92 144 H148 L145 190 L167 250 Q120 260 73 250 L95 190 Z" fill="#F1BDD0" />
              {/* Crisp white blouse bib */}
              <path d="M105 144 H135 L130 174 H110 Z" fill="#FFFDFB" />
              <rect x="93" y="185" width="54" height="8" rx="4" fill="#C55779" />
              <path d="M120 154 L109 163 L113 169 L120 160 L127 169 L131 163 Z" fill="#C55779" />
              <line x1="108" y1="193" x2="96" y2="252" stroke="#D792AC" strokeWidth="1.6" />
              <line x1="132" y1="193" x2="144" y2="252" stroke="#D792AC" strokeWidth="1.6" />
            </g>
          </g>
        );
    }
  };

  const renderHeadAndFace = () => (
    <g>
      {/* Neck */}
      <rect x="110" y="124" width="20" height="22" rx="8" fill={skin.swatch} stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="120" cy="128" rx="9" ry="4" fill={skin.secondarySwatch} opacity="0.55" />

      {/* Ears */}
      <ellipse cx="77" cy="96" rx="7" ry="10" fill={skin.swatch} stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="163" cy="96" rx="7" ry="10" fill={skin.swatch} stroke={OUTLINE} strokeWidth="2" />

      {/* Cute anime face oval */}
      <path
        d="M80 86 C80 56 97 44 120 44 C143 44 160 56 160 86 C160 112 143 130 120 130 C97 130 80 112 80 86 Z"
        fill={skin.swatch}
        stroke={OUTLINE}
        strokeWidth="2.2"
      />

      {/* Rosy peach blush cheeks */}
      <ellipse cx="94" cy="105" rx="9" ry="4.5" fill="#F29DB1" opacity="0.45" />
      <ellipse cx="146" cy="105" rx="9" ry="4.5" fill="#F29DB1" opacity="0.45" />

      {/* Left Eye */}
      <g transform="translate(101, 93)">
        <ellipse cx="0" cy="0" rx="8" ry="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6" />
        <ellipse cx="0.5" cy="1.2" rx="6.2" ry="7.8" fill={eye.swatch} />
        <ellipse cx="0.5" cy="4.2" rx="4.4" ry="3.2" fill={eye.secondarySwatch} opacity="0.7" />
        <circle cx="-2.2" cy="-2.2" r="2.6" fill="#FFFFFF" />
        <circle cx="2.6" cy="3" r="1.2" fill="#FFFFFF" opacity="0.9" />
        <path d="M-8.5 -4 Q0 -11.5 8.5 -4.5" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Right Eye */}
      <g transform="translate(139, 93)">
        <ellipse cx="0" cy="0" rx="8" ry="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.6" />
        <ellipse cx="-0.5" cy="1.2" rx="6.2" ry="7.8" fill={eye.swatch} />
        <ellipse cx="-0.5" cy="4.2" rx="4.4" ry="3.2" fill={eye.secondarySwatch} opacity="0.7" />
        <circle cx="-2.4" cy="-2.2" r="2.6" fill="#FFFFFF" />
        <circle cx="2.4" cy="3" r="1.2" fill="#FFFFFF" opacity="0.9" />
        <path d="M-8.5 -4.5 Q0 -11.5 8.5 -4" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>

      {/* Soft eyebrows */}
      <path d="M93 78 Q101 74 109 77" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.75" />
      <path d="M131 77 Q139 74 147 78" stroke={OUTLINE} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.75" />

      {/* Tiny cute nose */}
      <path d="M119.5 103 Q121 105 119.5 106.5" stroke={OUTLINE} strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.55" />

      {/* Warm friendly smile */}
      <path d="M112 113 Q120 120 128 113" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );

  const renderFrontHair = () => {
    const main = hair.swatch;
    const sheen = hair.secondarySwatch;
    return (
      <g stroke={OUTLINE} strokeWidth="2.1" strokeLinejoin="round">
        {/* Top crown & soft anime bangs */}
        <path
          d="M72 86 C71 48 92 28 120 28 C148 28 169 48 168 86 C163 72 158 64 152 62 C152 72 148 79 144 82 C142 70 137 62 132 60 C130 71 124 80 119 82 C117 70 112 61 106 59 C104 70 98 79 92 82 C90 72 87 64 84 61 C80 68 76 76 72 86 Z"
          fill={main}
        />
        {/* Side face-framing strands */}
        <path d="M74 78 C71 100 72 118 81 128 C79 114 81 98 84 82 Z" fill={main} />
        <path d="M166 78 C169 100 168 118 159 128 C161 114 159 98 156 82 Z" fill={main} />
        {/* Hair highlight sheen */}
        <path d="M88 53 Q104 42 124 44" stroke={sheen} strokeWidth="4.2" strokeLinecap="round" fill="none" opacity="0.65" />
        <path d="M134 46 Q146 49 152 56" stroke={sheen} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>
    );
  };

  const renderAccessories = () => (
    <g>
      {/* School Bag (crossbody strap + satchel at hip) */}
      {has('school-bag') && variant === 'full' && (
        <g stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round">
          <line x1="96" y1="146" x2="152" y2="210" stroke="#7A5246" strokeWidth="5.5" />
          <rect x="140" y="202" width="38" height="30" rx="7" fill="#8D6150" />
          <path d="M140 209 C140 202 146 202 159 202 C172 202 178 202 178 209 V217 Q159 224 140 217 Z" fill="#A0705C" />
          <circle cx="159" cy="218" r="3" fill="#F5CB69" />
          {/* Cute pink charm */}
          <circle cx="144" cy="206" r="4" fill="#F4C6D7" />
        </g>
      )}

      {/* Satin neck ribbon */}
      {has('ribbon') && (
        <g stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round">
          <path d="M104 146 Q120 156 136 146" stroke="#DF85A5" strokeWidth="4.5" fill="none" />
          <path d="M120 151 L106 160 L111 169 L120 158 L129 169 L134 160 Z" fill="#F0A4BE" />
          <circle cx="120" cy="152" r="4" fill="#DF85A5" />
        </g>
      )}

      {/* Round gold study glasses */}
      {has('round-glasses') && (
        <g fill="none" stroke="#9C6E4E" strokeWidth="2.3">
          <circle cx="101" cy="94" r="12.5" fill="#FFFFFF" fillOpacity="0.16" />
          <circle cx="139" cy="94" r="12.5" fill="#FFFFFF" fillOpacity="0.16" />
          <path d="M113.5 93 Q120 90 126.5 93" />
          <line x1="88.5" y1="92" x2="80" y2="90" />
          <line x1="151.5" y1="92" x2="160" y2="90" />
        </g>
      )}

      {/* Pastel over-ear headphones */}
      {has('headphones') && (
        <g stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round">
          <path d="M72 86 C72 34 168 34 168 86" fill="none" stroke="#E9E0F5" strokeWidth="8.5" />
          <path d="M72 86 C72 34 168 34 168 86" fill="none" stroke={OUTLINE} strokeWidth="1.6" opacity="0.4" />
          <rect x="64" y="78" width="16" height="30" rx="8" fill="#F4C6D7" />
          <rect x="160" y="78" width="16" height="30" rx="8" fill="#F4C6D7" />
          <rect x="69" y="84" width="6" height="18" rx="3" fill="#FFF8F0" stroke="none" />
          <rect x="165" y="84" width="6" height="18" rx="3" fill="#FFF8F0" stroke="none" />
        </g>
      )}

      {/* Big cute pink hair bow */}
      {has('pink-bow') && (
        <g transform="translate(150, 42) rotate(18)" stroke={OUTLINE} strokeWidth="1.8" strokeLinejoin="round">
          <path d="M0 0 C-14 -14 -24 2 -14 11 C-8 16 0 6 0 0 Z" fill="#F0A4BE" />
          <path d="M0 0 C14 -14 24 2 14 11 C8 16 0 6 0 0 Z" fill="#F0A4BE" />
          <path d="M-2 3 L-10 20 L-2 17 Z" fill="#E392B0" />
          <path d="M2 3 L10 20 L2 17 Z" fill="#E392B0" />
          <circle cx="0" cy="2" r="4.8" fill="#D97D9E" />
        </g>
      )}

      {/* Gold star hair clip */}
      {has('star-clip') && (
        <g transform="translate(88, 66) rotate(-14)" stroke={OUTLINE} strokeWidth="1.4" strokeLinejoin="round">
          <line x1="0" y1="0" x2="14" y2="0" stroke="#C99634" strokeWidth="2.4" />
          <path d="M0 -8 L2.6 -2.6 L8.4 -1.8 L4.2 2.2 L5.2 8 L0 5.2 L-5.2 8 L-4.2 2.2 L-8.4 -1.8 L-2.6 -2.6 Z" fill="#F5CB69" />
        </g>
      )}

      {/* Sakura daisy flower clip */}
      {has('flower-clip') && (
        <g transform="translate(153, 72)" stroke={OUTLINE} strokeWidth="1.2">
          <circle cx="0" cy="-6" r="4.5" fill="#F7C2D4" />
          <circle cx="5.7" cy="-1.8" r="4.5" fill="#F7C2D4" />
          <circle cx="3.5" cy="4.8" r="4.5" fill="#F7C2D4" />
          <circle cx="-3.5" cy="4.8" r="4.5" fill="#F7C2D4" />
          <circle cx="-5.7" cy="-1.8" r="4.5" fill="#F7C2D4" />
          <circle cx="0" cy="0" r="3.6" fill="#F4CC67" />
        </g>
      )}
    </g>
  );

  return (
    <svg
      viewBox={viewBox}
      className={`block w-full h-full select-none ${className}`}
      role="img"
      aria-label={`${character.characterName} anime student character`}
    >
      {renderBackground()}
      {renderBackHair()}
      {renderLegsAndShoes()}
      {renderBottom()}
      {renderDress()}
      {renderTop()}
      {renderHeadAndFace()}
      {renderFrontHair()}
      {renderAccessories()}
    </svg>
  );
}
