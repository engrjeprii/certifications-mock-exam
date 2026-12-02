import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

describe('SAA-C03 Drill App integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts immediately with a verified question and no API key gate', () => {
    render(<App />);
    expect(screen.getByText('SAA-C03 Drill')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Check answer' })).toBeDisabled();
  });

  it('checks an answer, reveals the 4-part explanation, updates score, and advances to next question', async () => {
    const user = userEvent.setup();
    render(<App />);

    const choiceGroup = screen.getByRole('group', { name: 'Answer choices' });
    const choiceButtons = within(choiceGroup).getAllByRole('button');
    await user.click(choiceButtons[0]);

    const checkBtn = screen.getByRole('button', { name: 'Check answer' });
    if (checkBtn.hasAttribute('disabled')) {
      // Handle Choose TWO scenario if selected randomly on startup
      await user.click(choiceButtons[1]);
    }

    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(screen.getByLabelText('Answer explanation')).toBeInTheDocument();
    expect(screen.getByText('Option-by-option breakdown')).toBeInTheDocument();
    expect(screen.getByText('Key exam clues')).toBeInTheDocument();
    expect(screen.getByText('Service takeaway')).toBeInTheDocument();
    expect(screen.getByLabelText('Overall accuracy')).toHaveTextContent('/1');

    await user.click(screen.getByRole('button', { name: /Next question/i }));
    expect(screen.queryByLabelText('Answer explanation')).not.toBeInTheDocument();
  });

  it('shows empty state for Missed pool and recovers via Show all questions', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Missed/i }));
    expect(screen.getByText('Nothing in this queue')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Show all questions' }));
    expect(screen.getByLabelText('Practice question')).toBeInTheDocument();
  });

  it('defaults AI Settings to OpenAI, saves key, and keeps key when study progress resets', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /AI Settings/i }));
    const providerSelect = screen.getByLabelText('Provider') as HTMLSelectElement;
    expect(providerSelect.value).toBe('openai');

    const keyInput = screen.getByLabelText('API key');
    await user.type(keyInput, 'sk-demo-openai-key');
    await user.click(screen.getByRole('button', { name: 'Save settings' }));
    await user.click(screen.getByRole('button', { name: 'Close AI settings' }));

    expect(screen.getByRole('button', { name: /OpenAI ready/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Progress' }));
    await user.click(screen.getByRole('button', { name: 'Reset study progress' }));
    await user.click(screen.getByRole('button', { name: 'Confirm reset' }));
    await user.click(screen.getByRole('button', { name: 'Close progress drawer' }));

    expect(screen.getByRole('button', { name: /OpenAI ready/i })).toBeInTheDocument();
  });

  it('runs a 10-question timed set, grades submission, and displays summary and explanations', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Timed set/i }));
    expect(screen.getByLabelText('Timed set setup')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Start timed set/i }));
    expect(screen.getByLabelText('Active timed set')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Submit set' }));
    expect(screen.getByLabelText('Timed set results')).toBeInTheDocument();
    expect(screen.getByText('Timed set summary')).toBeInTheDocument();
    expect(screen.getAllByLabelText('Answer explanation')).toHaveLength(10);
  });

  it('toggles question acronyms and services inline, shows Service takeaway hints, and filters Glossary tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    const questionPanel = screen.getByLabelText('Practice question');
    const servicesBtn = within(questionPanel).getByRole('button', {
      name: /Services/i,
    });
    await user.click(servicesBtn);
    expect(screen.getByLabelText('AWS services in this question')).toBeInTheDocument();

    const acronymsBtn = screen.getByRole('button', { name: /Acronyms/i });
    await user.click(acronymsBtn);
    expect(screen.getByLabelText('Acronyms in this question')).toBeInTheDocument();

    const choiceGroup = screen.getByRole('group', { name: 'Answer choices' });
    const choiceButtons = within(choiceGroup).getAllByRole('button');
    await user.click(choiceButtons[0]);
    const checkBtn = screen.getByRole('button', { name: 'Check answer' });
    if (checkBtn.hasAttribute('disabled')) {
      await user.click(choiceButtons[1]);
    }
    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(screen.getByText('Acronyms used')).toBeInTheDocument();
    expect(screen.getAllByText(/Best for:/i).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('button', { name: 'Glossary' }));
    expect(screen.getByLabelText('Study glossary')).toBeInTheDocument();

    const searchInput = screen.getByLabelText('Search acronym or meaning');
    await user.type(searchInput, 'OAC');
    expect(screen.getByText('Origin Access Control')).toBeInTheDocument();

    await user.clear(searchInput);
    await user.click(screen.getByRole('tab', { name: 'AWS Services' }));
    const serviceSearch = screen.getByLabelText('Search service or use case');
    await user.type(serviceSearch, 'DSQL');
    expect(screen.getByText('Amazon Aurora DSQL')).toBeInTheDocument();
  });

  it('tests AWS service functionalities in Services quiz mode with 4-option comparison', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Services quiz/i }));
    expect(
      screen.getByLabelText('AWS service functionality question'),
    ).toBeInTheDocument();

    const choiceGroup = screen.getByRole('group', { name: 'Service choices' });
    const choiceButtons = within(choiceGroup).getAllByRole('button');
    expect(choiceButtons).toHaveLength(4);

    await user.click(choiceButtons[0]);
    await user.click(screen.getByRole('button', { name: 'Check answer' }));

    expect(
      screen.getByLabelText('Service functionality explanation'),
    ).toBeInTheDocument();
    expect(screen.getByText('Compare all 4 options')).toBeInTheDocument();
    expect(screen.getByLabelText('Services quiz accuracy')).toHaveTextContent(
      '/1',
    );

    await user.click(screen.getByRole('button', { name: /Next service/i }));
    expect(
      screen.queryByLabelText('Service functionality explanation'),
    ).not.toBeInTheDocument();
  });
});
