import React, { useState } from 'react';
import BpkText from '@skyscanner/backpack-web/bpk-component-text';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import BpkCalendar, {
  CALENDAR_SELECTION_TYPE,
} from '@skyscanner/backpack-web/bpk-component-calendar';
import BpkSegmentedControl from '@skyscanner/backpack-web/bpk-component-segmented-control';
import BpkCard from '@skyscanner/backpack-web/bpk-component-card';
import SmTickCircle from '@skyscanner/backpack-web/bpk-component-icon/sm/tick-circle';
import SmDeals from '@skyscanner/backpack-web/bpk-component-icon/sm/deals';
import SmHeadset from '@skyscanner/backpack-web/bpk-component-icon/sm/headset';
import SmCalendar from '@skyscanner/backpack-web/bpk-component-icon/sm/calendar';
import SmLock from '@skyscanner/backpack-web/bpk-component-icon/sm/lock';
import { format } from 'date-fns';
import { cssModules } from '@skyscanner/backpack-web/bpk-react-utils';

import STYLES from './App.scss';

const getClassName = cssModules(STYLES);

// --- Calendar locale helpers ---
// date-fns v3 format patterns: https://date-fns.org/docs/format
const formatDateFull = (date) => format(date, 'EEEE, do MMMM yyyy');
const formatMonth = (date) => format(date, 'MMMM yyyy');

// Required by BpkCalendar — each entry must include nameNarrow per the component's
// internal proptype validation (see bpk-component-calendar/test-utils.js).
const daysOfWeek = [
  { name: 'Sunday', nameAbbr: 'Sun', nameNarrow: 'S', index: 0, isWeekend: true },
  { name: 'Monday', nameAbbr: 'Mon', nameNarrow: 'M', index: 1, isWeekend: false },
  { name: 'Tuesday', nameAbbr: 'Tue', nameNarrow: 'T', index: 2, isWeekend: false },
  { name: 'Wednesday', nameAbbr: 'Wed', nameNarrow: 'W', index: 3, isWeekend: false },
  { name: 'Thursday', nameAbbr: 'Thu', nameNarrow: 'T', index: 4, isWeekend: false },
  { name: 'Friday', nameAbbr: 'Fri', nameNarrow: 'F', index: 5, isWeekend: false },
  { name: 'Saturday', nameAbbr: 'Sat', nameNarrow: 'S', index: 6, isWeekend: true },
];

// Trip type options for the segmented control
const TRIP_TYPES = ['One way', 'Round trip'];

const App = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  // Trip type: 0 = One way, 1 = Round trip (local state only, no routing logic)
  const [tripTypeIndex, setTripTypeIndex] = useState(0);

  // Callback for BpkCalendar — receives a Date object on click.
  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  return (
    <div className={getClassName('App')}>
      {/* --- Header --- */}
      <header className={getClassName('App__header')}>
        <div className={getClassName('App__header-inner')}>
          <BpkText
            tagName="h1"
            textStyle="xxl"
            className={getClassName('App__heading')}
          >
            Flight Schedule
          </BpkText>
          <BpkText tagName="p" className={getClassName('App__subheading')}>
            Find the best fares for your next trip
          </BpkText>
        </div>
      </header>

      {/* --- Main content --- */}
      <main className={getClassName('App__main')}>

        {/* 1. Trip type selector — Backpack BpkSegmentedControl */}
        <section className={getClassName('App__section')}>
          <BpkText tagName="h2" textStyle="lg" className={getClassName('App__section-title')}>
            Trip type
          </BpkText>
          <div className={getClassName('App__segmented-wrapper')}>
            <BpkSegmentedControl
              buttonContents={TRIP_TYPES}
              selectedIndex={tripTypeIndex}
              onItemClick={(index) => setTripTypeIndex(index)}
              label="Select trip type"
            />
          </div>
        </section>

        {/* 2. Route display — static mock */}
        <section className={getClassName('App__section')}>
          <div className={getClassName('App__route')}>
            <div className={getClassName('App__route-city')}>
              <BpkText textStyle="xl" tagName="span" className={getClassName('App__route-code')}>BOM</BpkText>
              <BpkText textStyle="sm" tagName="span" className={getClassName('App__route-name')}>Mumbai</BpkText>
            </div>
            <div className={getClassName('App__route-arrow')}>
              <span className={getClassName('App__route-line')} />
              <span className={getClassName('App__route-icon')}>✈</span>
              <span className={getClassName('App__route-line')} />
            </div>
            <div className={getClassName('App__route-city')}>
              <BpkText textStyle="xl" tagName="span" className={getClassName('App__route-code')}>GOI</BpkText>
              <BpkText textStyle="sm" tagName="span" className={getClassName('App__route-name')}>Goa</BpkText>
            </div>
          </div>
        </section>

        {/* 3. Calendar — departure date picker */}
        <section className={getClassName('App__section')}>
          <BpkText tagName="h2" textStyle="lg" className={getClassName('App__section-title')}>
            <SmCalendar className={getClassName('App__section-icon')} />
            Select departure date
          </BpkText>
          <div className={getClassName('App__calendar-container')}>
            <BpkCalendar
              id="departure-calendar"
              onDateSelect={handleDateSelect}
              formatMonth={formatMonth}
              formatDateFull={formatDateFull}
              daysOfWeek={daysOfWeek}
              weekStartsOn={0}
              changeMonthLabel="Change month"
              nextMonthLabel="Next month"
              previousMonthLabel="Previous month"
              selectionConfiguration={{
                type: CALENDAR_SELECTION_TYPE.single,
                date: selectedDate,
              }}
            />
          </div>
        </section>

        {/* 4. Flight summary card — appears only after a date is selected */}
        {selectedDate && (
          <section className={getClassName('App__section')}>
            <BpkCard padded className={getClassName('App__summary-card')}>
              <BpkText tagName="h3" textStyle="lg" className={getClassName('App__summary-title')}>
                Flight Summary
              </BpkText>
              <div className={getClassName('App__summary-row')}>
                <span className={getClassName('App__summary-label')}>Date</span>
                <BpkText textStyle="base" tagName="span" className={getClassName('App__summary-value')}>
                  {formatDateFull(selectedDate)}
                </BpkText>
              </div>
              <div className={getClassName('App__summary-row')}>
                <span className={getClassName('App__summary-label')}>Route</span>
                <BpkText textStyle="base" tagName="span" className={getClassName('App__summary-value')}>
                  Mumbai (BOM) → Goa (GOI)
                </BpkText>
              </div>
              <div className={getClassName('App__summary-row')}>
                <span className={getClassName('App__summary-label')}>Trip</span>
                <BpkText textStyle="base" tagName="span" className={getClassName('App__summary-value')}>
                  {TRIP_TYPES[tripTypeIndex]}
                </BpkText>
              </div>
              <div className={getClassName('App__summary-row', 'App__summary-row--price')}>
                <span className={getClassName('App__summary-label')}>Price</span>
                <BpkText textStyle="xl" tagName="span" className={getClassName('App__summary-price')}>
                  ₹4,250
                </BpkText>
                <BpkText textStyle="sm" tagName="span" className={getClassName('App__summary-onwards')}>
                  onwards
                </BpkText>
              </div>
            </BpkCard>
          </section>
        )}

        {/* 5. Continue button — preserves original template's alert('It works!') logic */}
        <div className={getClassName('App__cta')}>
          <BpkButton onClick={() => alert('It works!')}>Continue</BpkButton>
        </div>

        {/* 6. Trust strip — confidence-building info below the CTA */}
        <div className={getClassName('App__trust-strip')}>
          <div className={getClassName('App__trust-item')}>
            <SmTickCircle className={getClassName('App__trust-icon')} />
            <BpkText textStyle="sm" tagName="span">Free cancellation</BpkText>
          </div>
          <div className={getClassName('App__trust-item')}>
            <SmDeals className={getClassName('App__trust-icon')} />
            <BpkText textStyle="sm" tagName="span">Best price guarantee</BpkText>
          </div>
          <div className={getClassName('App__trust-item')}>
            <SmHeadset className={getClassName('App__trust-icon')} />
            <BpkText textStyle="sm" tagName="span">24/7 support</BpkText>
          </div>
          <div className={getClassName('App__trust-item')}>
            <SmLock className={getClassName('App__trust-icon')} />
            <BpkText textStyle="sm" tagName="span">Secure payment</BpkText>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
