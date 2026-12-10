---
version: alpha
name: <Site name>
description: <One sentence: the concept and its world>
colors:
  <ground-name>: "#RRGGBB"
  <ink-name>: "#RRGGBB"
  <muted-ink-name>: "#RRGGBB"
  <surface-name>: "#RRGGBB"
  <accent-name>: "#RRGGBB"
typography:
  display-xl:
    fontFamily: <Display face>
    fontSize: <e.g. 88px>
    fontWeight: <e.g. 700>
    lineHeight: <e.g. 1.0>
    letterSpacing: <e.g. -0.02em>
  heading-md:
    fontFamily: <Display face>
    fontSize: <e.g. 32px>
    fontWeight: <e.g. 600>
    lineHeight: <e.g. 1.15>
  body-md:
    fontFamily: <Text face>
    fontSize: <e.g. 18px>
    fontWeight: 400
    lineHeight: 1.6
  label-sm:
    fontFamily: <Text or utility face>
    fontSize: <e.g. 14px>
    fontWeight: 500
    lineHeight: 1.3
rounded:
  sm: <e.g. 4px>
  md: <e.g. 8px>
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: <e.g. 128px>
motion:
  state-change:
    duration: <e.g. 160>
    timingFunction: <e.g. cubic-bezier(0.16, 1, 0.3, 1)>
  signature-enter:
    duration: <e.g. 900>
    delay: 0
    timingFunction: <e.g. cubic-bezier(0.16, 1, 0.3, 1)>
components:
  button-primary:
    backgroundColor: "{colors.<accent-name>}"
    textColor: "{colors.<ink-name>}"
    rounded: "{rounded.sm}"
    padding: <e.g. 14px 22px>
---

<!--
Template for the project's DESIGN.md, written by the web-design skill at delivery (step 8). Keep the section order below: it follows the
open DESIGN.md format, which other design tools and agents can read. Replace every <placeholder>.
Token names should come from the concept's world (e.g. kiln-ash, cobalt), not generic names.
Delete this comment when filled in.
-->

## Overview

<The concept in two or three sentences: the idea, why it fits this audience, the track (Page / Site / Interface) and the level (Classic / Distinctive / Bold / Experimental). For Site and Interface, the four parts of the design language: structural motif, signature component, type and color, interaction grammar.>

**Signature:** <the one thing a visitor remembers>

## Colors

<Each color's role and where it's used. Which color means "act here". Contrast pairs that are safe for text.>

## Typography

<The faces, why they fit the world, the scale ratio, and how display, body and labels behave. Where the fonts are loaded from.>

## Layout

<Grid, max widths, spacing scale in use, how sections vary, the hero composition, the mobile approach.>

## Elevation & Depth

<The page's single depth strategy: borders, tints or shadows, and where each is used.>

## Shapes

<Radius system, image crops and masks, any recurring shapes from the world.>

## Motion & Micro-interaction

<The orchestrated moment, the easing in use, state-change timing, and the reduced-motion behaviour.>

## Voice & Content Strategy

<Tone in plain words, vocabulary from the subject, words to avoid, how actions are phrased.>

## Components

<Buttons, links, nav, cards or lists, forms: their states and any rules.>

## Do's and Don'ts

<Five to eight rules that keep future edits inside this system, e.g. "Cobalt only for actions and the signature".>
