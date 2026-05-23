import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { ms } from '@/lib/scale';

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const DEFAULT_SIZE = ms(18);
const DEFAULT_STROKE = 1.6;

function base({ size = DEFAULT_SIZE }: IconProps): {
  width: number;
  height: number;
  viewBox: string;
} {
  return { width: size, height: size, viewBox: '0 0 24 24' };
}

export function SearchIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth={strokeWidth} />
      <Path d="m20 20-3.5-3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function FilterIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M4 6h16M7 12h10M10 18h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BellIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M10 20a2 2 0 0 0 4 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BookmarkIcon(props: IconProps & { filled?: boolean }): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE, filled } = props;
  return (
    <Svg {...base(props)} fill={filled ? color : 'none'}>
      <Path
        d="M6 4h12v17l-6-4-6 4V4Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function GlobeIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 12h16M12 4c2.5 3 2.5 13 0 16M12 4c-2.5 3-2.5 13 0 16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BriefcaseIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Rect x="3" y="7" width="18" height="13" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function SparkIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M12 3v6m0 6v6M3 12h6m6 0h6M6.5 6.5l4 4m3 3 4 4M17.5 6.5l-4 4m-3 3-4 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ListIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M4 7h16M4 12h16M4 17h10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function TrendUpIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="m4 17 6-6 4 4 6-8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M14 7h6v6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function UsersIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Circle cx="9" cy="9" r="3.25" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3.5 19c.7-3 3.1-4.5 5.5-4.5s4.8 1.5 5.5 4.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M16 5.5a3 3 0 0 1 0 6M17.5 18.5c-.4-2-1.7-3.3-3.3-4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="m9 6 6 6-6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M4 12h16m-6-6 6 6-6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CalendarIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Rect x="3.5" y="5" width="17" height="15" rx="2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3.5 10h17M8 3v4m8-4v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function HomeIcon(props: IconProps & { filled?: boolean }): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE, filled } = props;
  return (
    <Svg {...base(props)} fill={filled ? color : 'none'}>
      <Path
        d="M3.5 11 12 4l8.5 7v8.5a1.5 1.5 0 0 1-1.5 1.5h-3.5v-6h-7v6H5a1.5 1.5 0 0 1-1.5-1.5V11Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function UserIcon(props: IconProps & { filled?: boolean }): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE, filled } = props;
  return (
    <Svg {...base(props)} fill={filled ? color : 'none'}>
      <Circle cx="12" cy="9" r="3.75" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4.5 20c1-3.6 4.2-5.5 7.5-5.5s6.5 1.9 7.5 5.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CompassIcon(props: IconProps & { filled?: boolean }): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE, filled } = props;
  return (
    <Svg {...base(props)} fill={filled ? color : 'none'}>
      <Circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="m14.5 9.5-1.2 4.5L8.5 15l1.2-4.5L14.5 9.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={filled ? color : 'none'}
      />
    </Svg>
  );
}

export function XIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M6 6l12 12M18 6 6 18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function SearchInboxIcon(props: IconProps): React.JSX.Element {
  const { color = 'currentColor', strokeWidth = DEFAULT_STROKE } = props;
  return (
    <Svg {...base(props)} fill="none">
      <Path
        d="M4 6.5C4 5.7 4.7 5 5.5 5h13a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11Z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M4 13h4l1.5 2h5l1.5-2h4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
