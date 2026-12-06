import { Children, memo, type ReactNode } from 'react';
import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';
import { color, fontFamily, typography, type FontWeightName, type TypographyVariant } from '../theme';
import { toPersianDigits } from '../utils/persian';

export type TextProps = RNTextProps & {
  /** Type style from the typography tokens. */
  variant?: TypographyVariant;
  /** Overrides the weight of the variant. */
  weight?: FontWeightName;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center';
  /**
   * Learning content in English: left-to-right and Latin digits.
   * Everything else gets Persian digits automatically.
   */
  latin?: boolean;
  children?: ReactNode;
};

/** Converts digits in plain string children; nested <Text> elements handle themselves. */
const localize = (children: ReactNode): ReactNode =>
  Children.map(children, (child) => (typeof child === 'string' || typeof child === 'number' ? toPersianDigits(child) : child));

export const Text = memo(function Text({ variant = 'body', weight, color: tint, align, latin, style, children, ...rest }: TextProps) {
  return (
    <RNText
      {...rest}
      style={[
        typography[variant],
        { color: tint ?? color.text.primary },
        weight && { fontFamily: fontFamily[weight] },
        latin ? styles.latin : styles.persian,
        align && { textAlign: align },
        style,
      ]}
    >
      {latin ? children : localize(children)}
    </RNText>
  );
});

const styles = StyleSheet.create({
  persian: { writingDirection: 'rtl' },
  latin: { writingDirection: 'ltr' },
});
