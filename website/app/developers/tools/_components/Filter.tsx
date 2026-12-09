'use client';

import { Option, Select, Typography } from '@mui/joy';

export function Filter({
  label,
  options,
  selectedOption,
  onClick,
  disabledOptions = [],
}: {
  label: string;
  options: string[];
  selectedOption: string;
  onClick: (value: string) => void;
  disabledOptions?: string[];
}) {
  const isActive = selectedOption !== 'All';

  return (
    <Select
      size="sm"
      value={selectedOption}
      onChange={(_, value) => value !== null && value !== selectedOption && onClick(value)}
      variant={isActive ? 'soft' : 'outlined'}
      color={isActive ? 'primary' : 'neutral'}
      startDecorator={
        <Typography level="body-xs" textColor="inherit" sx={{ opacity: 0.7 }}>
          {label}
        </Typography>
      }
      slotProps={{
        button: { 'aria-label': label },
        listbox: { sx: { maxHeight: 320 } },
      }}
      sx={{ minWidth: 150, fontWeight: 'md' }}
    >
      {options.map((option) => (
        <Option value={option} key={option} disabled={disabledOptions.includes(option)}>
          {option}
        </Option>
      ))}
    </Select>
  );
}
