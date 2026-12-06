// Developer gallery of every design-system component (not a product screen).
// Run `npm run web` (or open in Expo Go) to browse; sections mirror the web design-system page.
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Avatar, Badge, Button, ChallengeCard, ChoiceGrid, ChoiceTile, Chest, ContextBar, CourseRow, CourseTile, DayTracker, Divider, FriendStreaks,
  IconButton, Input, OtpInput, LessonFooter, LessonTooltip, LevelNode, OptionCard, ProficiencyBars, ProgressBar, ProgressRing,
  QuestCard, QuestionPrompt, RecordButton, SectionHeader, SentenceBuilder, SoundToggle, StartBubble, StatCard, StatChip,
  ScreenHeader, StatGrid, TabBar, TabButton, Text, type LessonFooterState, type OptionState,
  Accordion, AudioOption, BottomSheet, Checkbox, ListGroup, ListRow, Modal, Select, StreakCalendar, Switch, TextArea,
} from '../components';
import { Icon, iconNames } from '../icons/Icon';
import { Character, characterNames } from '../characters/Character';
import { useSound } from '../sound/SoundProvider';
import { color, space } from '../theme';

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="h3">{title}</Text>
      {note ? <Text variant="bodySub" color={color.text.tertiary}>{note}</Text> : null}
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}
const Row = ({ children, wrap }: { children: ReactNode; wrap?: boolean }) => <View style={[styles.row, wrap && styles.wrap]}>{children}</View>;

/** Icons drawn in white for coloured surfaces (path nodes, unit header). */
const ON_COLOR = new Set(['book', 'headphones', 'star', 'video', 'guidebook']);

const WORDS = [{ id: 'a', text: 'I' }, { id: 'b', text: 'drink' }, { id: 'c', text: 'tea' }, { id: 'd', text: 'every' }, { id: 'e', text: 'morning' }, { id: 'f', text: 'she' }, { id: 'g', text: 'coffee' }];
const TABS = [
  { key: 'home', icon: 'home', label: 'خانه' }, { key: 'practice', icon: 'practice', label: 'تمرین' },
  { key: 'league', icon: 'league', label: 'لیگ' }, { key: 'quests', icon: 'target', label: 'مأموریت‌ها' },
  { key: 'pro', icon: 'pro', label: 'فانگلیش پرو' }, { key: 'more', icon: 'more', label: 'بیشتر' },
] as const;
const TONE_FA = { default: 'پیش‌فرض', error: 'خطا', warning: 'هشدار', success: 'درست' } as const;
const GOALS = [
  { key: 'work', icon: 'practice', label: 'کار و شغل' }, { key: 'study', icon: 'mission', label: 'تحصیل و مهاجرت' },
  { key: 'travel', icon: 'talk', label: 'سفر' }, { key: 'fun', icon: 'volume', label: 'فیلم و موسیقی' },
  { key: 'brain', icon: 'target', label: 'تمرین ذهن' },
] as const;
const WEEK = [
  { label: 'ش', state: 'done' }, { label: 'ی', state: 'done' }, { label: 'د', state: 'frozen' }, { label: 'س', state: 'done' },
  { label: 'چ', state: 'empty' }, { label: 'پ', state: 'empty' }, { label: 'ج', state: 'empty' },
] as const;

export function Catalog() {
  const { answer, play } = useSound();
  const [footer, setFooter] = useState<LessonFooterState>('idle');
  const [otp, setOtp] = useState('');
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [built, setBuilt] = useState<string[]>(['a', 'b']);
  const [recording, setRecording] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('home');
  const [goal, setGoal] = useState<string | null>(null);
  const [course, setCourse] = useState<'en-us' | 'en-gb'>('en-us');
  const [push, setPush] = useState(true);
  const [sfx, setSfx] = useState(false);
  const [remember, setRemember] = useState(true);
  const [msg, setMsg] = useState('');
  const [dailyGoal, setDailyGoal] = useState<number | undefined>(10);
  const [modal, setModal] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [playing, setPlaying] = useState(false);

  const options = ['من هر صبح چای می‌نوشم.', 'من هر شب قهوه می‌نوشم.', 'او هر صبح چای می‌خورد.'];
  const optionState = (i: number): OptionState => (!checked ? (picked === i ? 'selected' : 'default') : i === 0 ? 'correct' : picked === i ? 'incorrect' : 'default');
  const nextFooter = () => {
    const order: LessonFooterState[] = ['idle', 'ready', 'correct', 'warning', 'incorrect'];
    const next = order[(order.indexOf(footer) + 1) % order.length];
    if (next === 'correct' || next === 'incorrect') answer(next === 'correct');
    setFooter(next);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="display" color={color.brand.primary}>فانگلیش</Text>
          <Text variant="subheading" color={color.text.secondary}>کاتالوگ کامپوننت‌های React Native</Text>
          <SoundToggle />
        </View>

        <Section title="شخصیت‌ها" note="از فایل فیگما؛ با animated حرکت آرام دارند.">
          <Row wrap>{characterNames.map((n) => <Character key={n} name={n} size={110} animated accessibilityLabel={n} />)}</Row>
        </Section>

        <Section title="آیکون‌ها" note="مجموعه‌ی اختصاصی فانگلیش. muted = حالت قفل.">
          <Row wrap>{iconNames.map((n) => <View key={n} style={styles.iconCell}><View style={ON_COLOR.has(n) && styles.onColor}><Icon name={n} size={28} /></View><Text variant="caption2" latin color={color.text.tertiary}>{n}</Text></View>)}</Row>
        </Section>

        <Section title="دکمه">
          <Text variant="label" color={color.text.tertiary}>اندازه‌ها</Text>
          <Button label="بزرگ" size="lg" /><Button label="متوسط" /><Button label="کوچک" size="sm" />
          <Text variant="label" color={color.text.tertiary}>حالت‌ها: پیش‌فرض، فشرده، در حال بارگذاری، غیرفعال</Text>
          <Row><Button label="ادامه" block={false} /><Button label="ادامه" active block={false} /><Button label="ادامه" loading block={false} /><Button label="ادامه" disabled block={false} /></Row>
          <Text variant="label" color={color.text.tertiary}>آیکون چپ و راست</Text>
          <Button label="دعوت از دوستان" iconRight="invite" />
          <Button label="بعدی" iconLeft="back" variant="secondary" />
          {(['primary', 'secondary', 'ghost'] as const).map((v) => (
            <View key={v} style={{ gap: space[8] }}>
              <Text variant="label" color={color.text.tertiary} latin>{v}</Text>
              <Row>{(['default', 'error', 'warning', 'success'] as const).map((t) => <Button key={t} label={TONE_FA[t]} variant={v} tone={t} size="sm" block={false} />)}</Row>
            </View>
          ))}
          <Text variant="label" color={color.text.tertiary}>رنگ‌های موضوع و خنثی</Text>
          <Row>{(['blue', 'purple', 'pink', 'neutral'] as const).map((t) => <Button key={t} label="ادامه" tone={t} size="sm" block={false} />)}</Row>
          <Text variant="label" color={color.text.tertiary}>فقط آیکون</Text>
          <Row><Button label="افزودن" iconLeft="plus" iconOnly size="sm" /><Button label="افزودن" iconLeft="plus" iconOnly /><Button label="پخش صدا" iconLeft="volume" iconOnly variant="secondary" size="lg" /></Row>
          <Row><IconButton icon="close" label="بستن" /><IconButton icon="back" label="بازگشت" /><IconButton icon="share" label="اشتراک" /><IconButton icon="report" label="گزارش" /><IconButton icon="settings" label="تنظیمات" /></Row>
          <Row><TabButton icon="talk" label="گفتگو" selected /><TabButton icon="talk" label="گفتگو" /><TabButton icon="mission" label="مأموریت" /><TabButton icon="chest" label="جایزه" /><TabButton icon="face" label="پروفایل" /></Row>
        </Section>

        <Section title="نوار بالا" note="ContextBar در پنج حالت فایل طراحی.">
          <View style={styles.frame}><ContextBar divider><CourseFlagChip /><StatChip type="streak" value={12} /><StatChip type="gem" value={527} /><StatChip type="heart" value={5} /></ContextBar></View>
          <View style={styles.frame}><ContextBar onClose={() => {}} progress={{ value: 7, max: 12 }} end={<StatChip type="heart" value={5} />} /></View>
          <View style={styles.frame}><ContextBar onClose={() => {}} end={<StatChip type="gem" value={527} />} /></View>
          <View style={styles.frame}><ContextBar onClose={() => {}} title="تنظیمات درس" end={<IconButton icon="settings" label="تنظیمات" />} /></View>
        </Section>

        <Section title="نوار پیشرفت و حلقه">
          {[0, 1, 10, 19, 20].map((v) => <ProgressBar key={v} value={v} max={20} showLabel />)}
          <Row>{[0, 1, 4].map((v) => <ProgressRing key={v} value={v} max={5} />)}</Row>
        </Section>

        <Section title="آمار" note="اعداد خودکار فارسی می‌شوند.">
          <Row><StatChip type="streak" value={12} /><StatChip type="xp" value={1750} /><StatChip type="gem" value={527} /><StatChip type="heart" value={5} /><StatChip type="streak" value={0} inactive /></Row>
          <StatGrid>
            <StatCard icon="streak" value={12} label="روز پیاپی" />
            <StatCard icon="xp" value={7750} label="کل امتیاز" />
            <StatCard icon="league" value="طلایی" label="لیگ" />
            <StatCard icon="target" value={14} label="امتیاز انگلیسی" />
          </StatGrid>
        </Section>

        <Section title="سؤال" note="شخصیت + حباب گفتگو؛ کلمه‌ی جدید رنگی است.">
          <QuestionPrompt instruction="این جمله را ترجمه کن" character="bean" onSpeak={() => play('correct')}
            words={[{ text: 'Amanda' }, { text: 'and' }, { text: 'I' }, { text: 'talk' }, { text: 'with' }, { text: 'the' }, { text: 'teacher', isNew: true }]} />
        </Section>

        <Section title="ساخت جمله" note="کلمه‌ها جابه‌جا می‌شوند و جایشان خالی می‌ماند (بدون پرش چیدمان).">
          <SentenceBuilder words={WORDS} answer={built} onChange={setBuilt} />
        </Section>

        <Section title="کارت گزینه">
          {options.map((o, i) => <OptionCard key={o} label={o} index={i + 1} state={optionState(i)} onPress={() => { if (!checked) setPicked(i); }} media={<Icon name={(['tea', 'coffee', 'tea'] as const)[i]} size={32} />} />)}
          <Row>
            <Button label="بررسی" block={false} disabled={picked == null || checked} onPress={() => { setChecked(true); answer(picked === 0); }} />
            <Button label="از اول" variant="secondary" block={false} onPress={() => { setChecked(false); setPicked(null); }} />
          </Row>
        </Section>

        <Section title="کاشی انتخاب" note="برای پرسش‌های آشنایی و نظرسنجی؛ دو ستون، ردیف آخر کش نمی‌آید.">
          <ScreenHeader title="چرا انگلیسی یاد می‌گیری؟" subtitle="یکی را انتخاب کن" inset={false} />
          <ChoiceGrid>
            {GOALS.map((g) => <ChoiceTile key={g.key} label={g.label} media={<Icon name={g.icon} size={56} />} selected={goal === g.key} onPress={() => setGoal(g.key)} />)}
          </ChoiceGrid>
          <Divider label="از کجا با ما آشنا شدی؟" />
        </Section>

        <Section title="پایین صفحه‌ی سؤال" note="روی دکمه بزنید تا حالت‌ها عوض شوند.">
          <View style={styles.frame}>
            <LessonFooter state={footer} onCheck={nextFooter} onContinue={nextFooter} onShare={() => {}} onReport={() => {}}
              detail={footer === 'incorrect' ? 'I drink tea every morning.' : footer === 'warning' ? 'یک غلط املایی داشتی: morning' : footer === 'correct' ? 'ترجمه با یک اصلاح کوچک: every' : undefined}
              detailLatin={footer === 'incorrect'} />
          </View>
          {footer === 'idle' && <Button label="فعال کردن «بررسی»" variant="secondary" onPress={() => setFooter('ready')} />}
        </Section>

        <Section title="سوییچ و چک‌باکس">
          <Row><Switch value={push} onValueChange={setPush} accessibilityLabel="اعلان‌ها" /><Switch value={false} disabled /><Switch value disabled /></Row>
          <Checkbox checked={remember} onChange={setRemember} label="مرا به خاطر بسپار" />
          <Checkbox checked={false} error label="قوانین را می‌پذیرم" />
          <Checkbox checked disabled label="غیرفعال" />
        </Section>

        <Section title="ردیف فهرست و پرسش‌ها">
          <ListGroup title="عمومی">
            <ListRow title="پروفایل من" icon="profile" onPress={() => {}} />
            <ListRow title="هدف روزانه" value="۱۰ دقیقه" onPress={() => {}} />
            <ListRow title="تم روشن" end="check" selected />
            <ListRow title="اعلان‌ها" description="خبرهای تازه‌ی برنامه" end={<Switch value={push} onValueChange={setPush} />} />
            <ListRow title="جلوه‌های صوتی" description="صدای لمس و پاسخ" end={<Switch value={sfx} onValueChange={setSfx} />} />
            <ListRow title="انگلیسی آمریکایی" icon="talk" end="delete" onDelete={() => {}} />
            <ListRow title="خروج از حساب" danger onPress={() => {}} end="none" />
          </ListGroup>
          <Accordion question="فانگلیش چیست؟" answer="برنامه‌ی یادگیری انگلیسی برای فارسی‌زبان‌ها؛ با درس‌های کوتاه و تمرین گفتار و شنیدار." defaultOpen />
          <Accordion question="بدون اینترنت هم کار می‌کند؟" answer="درس‌های دانلودشده بدون اینترنت هم باز می‌شوند." />
        </Section>

        <Section title="متن چندخطی، منوی کشویی، فیلد با آیکون">
          <Input icon="mail" placeholder="ایمیل" latin keyboardType="email-address" />
          <Input placeholder="رمز عبور" secureTextEntry revealable helper="دست‌کم ۸ نویسه، با عدد" />
          <TextArea label="پیام" placeholder="برایمان بنویس…" value={msg} onChangeText={setMsg} maxLength={500} showCount />
          <TextArea placeholder="برایمان بنویس…" error="دست‌کم ۲۰ نویسه بنویس" />
          <Select placeholder="هدف روزانه را انتخاب کن" value={dailyGoal} onChange={setDailyGoal} icon="timer"
            options={[5, 10, 15, 20].map((m) => ({ value: m, label: `${m} دقیقه در روز` }))} />
        </Section>

        <Section title="پنجره و برگه‌ی پایین" note="روی دکمه‌ها بزنید.">
          <Row><Button label="پنجره‌ی تأیید" variant="secondary" block={false} onPress={() => setModal(true)} /><Button label="برگه‌ی پایین" variant="secondary" block={false} onPress={() => setSheet(true)} /></Row>
          <Modal visible={modal} title="از درس خارج می‌شوی؟" message="پیشرفت این درس از دست می‌رود." cancelLabel="ادامه" confirmLabel="خروج" tone="error" onCancel={() => setModal(false)} onConfirm={() => setModal(false)} />
          <BottomSheet visible={sheet} title="زنجیره" onClose={() => setSheet(false)}>
            <StreakCalendar title="آذر ۱۴۰۵" startWeekday={3} days={30} streakDays={[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]} today={16} />
            <Button label="بستن" onPress={() => setSheet(false)} />
          </BottomSheet>
          <StreakCalendar title="آذر ۱۴۰۵" startWeekday={3} days={30} streakDays={[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]} today={16} />
        </Section>

        <Section title="گزینه‌ی صوتی">
          <AudioOption playing={playing} onPress={() => setPlaying((p) => !p)} />
          <AudioOption state="selected" /><AudioOption state="correct" /><AudioOption state="incorrect" /><AudioOption disabled />
        </Section>

        <Section title="ضبط صدا">
          <RecordButton recording={recording} onPress={() => setRecording((r) => !r)} />
        </Section>

        <Section title="مسیر یادگیری" note="سربرگ واحد، گره‌ها، برچسب «شروع» و راهنمای درس.">
          <SectionHeader eyebrow="بخش ۲، واحد ۱۰" title="بگو اهل کجایی" theme="orange" onGuidebook={() => {}} />
          <SectionHeader eyebrow="بخش ۲، واحد ۱۱" title="در رستوران" theme="purple" onGuidebook={() => {}} />
          <Row wrap>
            <LevelNode state="gold" />
            <LevelNode state="complete" kind="lesson" />
            <View style={styles.center}><StartBubble /><LevelNode state="active" kind="listening" progress={{ value: 2, max: 5 }} /></View>
            <LevelNode state="active" kind="speaking" theme="green" />
            <LevelNode state="locked" kind="video" />
            <LevelNode state="locked" kind="practice" />
          </Row>
          <Text variant="label">نوع درس (رنگ پیش‌فرض هر نوع)</Text>
          <Row wrap>
            {(['lesson', 'listening', 'speaking', 'video', 'practice', 'review'] as const).map((k) => <LevelNode key={k} state="active" kind={k} />)}
          </Row>
          <Text variant="label">رنگ موضوع درس (color)</Text>
          <Row wrap>
            {(Object.keys(color.lesson) as (keyof typeof color.lesson)[]).map((c) => <LevelNode key={c} state="active" color={c} />)}
          </Row>
          <LessonTooltip title="بگو اهل کجایی" subtitle="درس ۲ از ۵" actionLabel="شروع درس +۱۰ امتیاز" />
          <LessonTooltip title="در رستوران" subtitle="اول واحد قبلی را تمام کن" actionLabel="قفل" locked arrowAt={0.25} />
          <LessonTooltip title="بگو اهل کجایی" subtitle="درس ۲ از ۵" actionLabel="شروع درس +۱۰ امتیاز" arrow="down" />
          <LessonTooltip title="بگو اهل کجایی" subtitle="درس ۲ از ۵" actionLabel="شروع درس +۱۰ امتیاز" arrow="none" />
        </Section>

        <Section title="مأموریت‌ها و جایزه">
          <Row>
            {(['bronze', 'silver', 'gold'] as const).map((t) => <Chest key={t} tier={t} size={44} />)}
            {(['bronze', 'silver', 'gold'] as const).map((t) => <Chest key={`o${t}`} tier={t} open size={44} />)}
          </Row>
          <QuestCard icon="streak" title="روز پیاپی را ادامه بده" value={0} max={1} reward="bronze" />
          <View>
            <QuestCard icon="xp" title="۵۰ امتیاز بگیر" value={50} max={50} placement="top" />
            <QuestCard icon="target" title="۵ درس با دقت ۹۰٪" value={2} max={5} reward="silver" placement="middle" />
            <QuestCard icon="timer" title="۱۵ دقیقه تمرین" value={9} max={15} placement="bottom" />
          </View>
          <ChallengeCard title="چالش آذر" value={5} max={25} timeLeft="۱۰ روز مانده" />
        </Section>

        <Section title="روزهای هفته و سطح">
          <DayTracker days={WEEK} today={3} />
          <Row>{([0, 1, 2, 3, 4] as const).map((l) => <ProficiencyBars key={l} level={l} />)}</Row>
        </Section>

        <Section title="دوستان">
          <Row><Avatar name="سارا" /><Avatar name="علی" badge={color.gamification.streak} /><Avatar empty /></Row>
          <FriendStreaks friends={[{ id: '1', name: 'نیما' }, { id: '2', name: 'مریم' }]} />
        </Section>

        <Section title="انتخاب دوره">
          <CourseRow>
            <CourseTile kind="en-us" label="آمریکایی" selected={course === 'en-us'} onPress={() => setCourse('en-us')} />
            <CourseTile kind="en-gb" label="بریتانیایی" selected={course === 'en-gb'} onPress={() => setCourse('en-gb')} />
            <CourseTile label="دوره‌ی جدید" />
          </CourseRow>
        </Section>

        <Section title="فرم و برچسب">
          <Input placeholder="شماره موبایل یا ایمیل" keyboardType="email-address" />
          <Input placeholder="رمز عبور" secureTextEntry focused actionLabel="فراموش کردی؟" />
          <Input placeholder="ایمیل" defaultValue="sara@example.com" latin />
          <Input placeholder="شماره موبایل" defaultValue="۰۹۱۲" error="شماره‌ی موبایل کامل نیست" />
          <Input placeholder="کد معرف" disabled />
          <Input prefix="+98" placeholder="912 345 6789" keyboardType="phone-pad" />
          <OtpInput value={otp} onChange={setOtp} />
          <OtpInput value="1234" onChange={() => {}} length={5} error="کد اشتباه است" />
          <Divider label="ورود آسان" />
          <Button label="ورود با گوگل" variant="secondary" iconLeft="google" />
          <Button label="ورود با اپل" variant="secondary" iconLeft="apple" />
          <Button label="ورود با شماره موبایل" variant="secondary" iconLeft="phone" />
          <Row><Badge label="جدید" /><Badge label="پرو" bg={color.gamification.proSubtle} color={color.gamification.proDepth} /></Row>
          <Divider label="یا" />
        </Section>
      </ScrollView>
      <TabBar items={TABS} active={tab} onChange={setTab} />
    </View>
  );
}

function CourseFlagChip() {
  return <View style={styles.row}><Icon name="book" size={22} color={color.brand.primary} /><Text variant="number">۱۴</Text></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg.page },
  content: { padding: space[16], gap: space[32], paddingBottom: space[64] },
  header: { gap: space[4], alignItems: 'flex-start' },
  section: { gap: space[8] },
  sectionBody: { gap: space[12], marginTop: space[8] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  wrap: { flexWrap: 'wrap' },
  center: { alignItems: 'center' },
  frame: { borderWidth: 1, borderColor: color.border.default, borderRadius: 16, overflow: 'hidden' },
  iconCell: { width: 64, alignItems: 'center', gap: 2 },
  onColor: { backgroundColor: color.brand.primary, borderRadius: 8, padding: 2 },
});
