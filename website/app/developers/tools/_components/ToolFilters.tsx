import { Button, Sheet, Switch, Typography } from '@mui/joy';
import { RotateCcw } from 'lucide-react';
import { Filter } from './Filter';
import toolsJSON from '@/lib/generated/devToolsOutput.json';
import { DevToolsOutput, ToolOutput } from '../../../../../scripts/dev-tools/types';
import { useMemo } from 'react';

export function ToolFilters({
  category,
  setCategory,
  platform,
  setPlatform,
  language,
  setLanguage,
  showObsolete,
  setShowObsolete,
  getMatchCount,
}: {
  category: string;
  setCategory: (category: string) => void;
  platform: string;
  setPlatform: (platform: string) => void;
  language: string;
  setLanguage: (language: string) => void;
  showObsolete: string;
  setShowObsolete: (showObsolete: string) => void;
  getMatchCount: (category: string, platform: string, language: string, showObsolete: string) => number;
}) {
  const tools = toolsJSON as DevToolsOutput;
  const allCategories = Object.keys(tools);

  const { allPlatformsSet, allLanguagesSet } = useMemo(
    () =>
      allCategories.reduce(
        ({ allPlatformsSet, allLanguagesSet }, category) => {
          Object.keys(tools[category]).forEach((subCategory: string) => {
            tools[category][subCategory].tools.forEach((tool: ToolOutput) => {
              tool.platforms.forEach((platform: string) => {
                allPlatformsSet.add(platform);
              });
              tool.languages.forEach((language: string) => {
                allLanguagesSet.add(language);
              });
            });
          });
          return { allPlatformsSet, allLanguagesSet };
        },
        { allPlatformsSet: new Set<string>(), allLanguagesSet: new Set<string>() }
      ),
    [allCategories, tools]
  );

  const allCategoriesOptions = useMemo(() => ['All', ...allCategories], [allCategories]);
  const allPlatformsOptions = useMemo(() => ['All', ...Array.from(allPlatformsSet).sort()], [allPlatformsSet]);
  const allLanguagesOptions = useMemo(() => ['All', ...Array.from(allLanguagesSet).sort()], [allLanguagesSet]);

  const disabledCategories = useMemo(
    () => allCategoriesOptions.filter((opt) => getMatchCount(opt, platform, language, showObsolete) === 0),
    [allCategoriesOptions, platform, language, showObsolete, getMatchCount]
  );

  const disabledPlatforms = useMemo(
    () => allPlatformsOptions.filter((opt) => getMatchCount(category, opt, language, showObsolete) === 0),
    [allPlatformsOptions, category, language, showObsolete, getMatchCount]
  );

  const disabledLanguages = useMemo(
    () => allLanguagesOptions.filter((opt) => getMatchCount(category, platform, opt, showObsolete) === 0),
    [allLanguagesOptions, category, platform, showObsolete, getMatchCount]
  );

  const obsoleteToggleDisabled =
    getMatchCount(category, platform, language, showObsolete === 'Show' ? 'Hide' : 'Show') === 0;
  const matchCount = getMatchCount(category, platform, language, showObsolete);
  const hasActiveFilters =
    category !== 'All' || platform !== 'All' || language !== 'All' || showObsolete !== 'Hide';

  return (
    <Sheet
      variant="outlined"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: 1.5,
        rowGap: 1,
        px: 1.5,
        py: 1,
        borderRadius: 'md',
      }}
    >
      <Filter
        label="Category"
        options={allCategoriesOptions}
        selectedOption={category}
        onClick={(option) => setCategory(option)}
        disabledOptions={disabledCategories}
      />
      <Filter
        label="Platform"
        options={allPlatformsOptions}
        selectedOption={platform}
        onClick={(option) => setPlatform(option)}
        disabledOptions={disabledPlatforms}
      />
      <Filter
        label="Language"
        options={allLanguagesOptions}
        selectedOption={language}
        onClick={(option) => setLanguage(option)}
        disabledOptions={disabledLanguages}
      />
      <Typography
        component="label"
        level="body-sm"
        startDecorator={
          <Switch
            size="sm"
            checked={showObsolete === 'Show'}
            disabled={obsoleteToggleDisabled}
            onChange={(event) => setShowObsolete(event.target.checked ? 'Show' : 'Hide')}
          />
        }
        sx={{ gap: 0.5 }}
      >
        Show obsolete*
      </Typography>
      {hasActiveFilters && (
        <Button
          size="sm"
          variant="plain"
          color="neutral"
          startDecorator={<RotateCcw size={14} />}
          onClick={() => {
            setCategory('All');
            setPlatform('All');
            setLanguage('All');
            setShowObsolete('Hide');
          }}
        >
          Reset
        </Button>
      )}
      <Typography level="body-sm" sx={{ ml: 'auto' }} aria-live="polite">
        <Typography color="primary" fontWeight="lg">
          {matchCount}
        </Typography>{' '}
        {matchCount === 1 ? 'tool' : 'tools'}
      </Typography>
    </Sheet>
  );
}
