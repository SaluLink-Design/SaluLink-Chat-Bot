# Medical Aid User AI Chatbot App

A comprehensive medical aid assistant application that helps users understand their conditions, ICD-10 codes, and treatment coverage through an AI-powered chatbot interface.

## Features

### Core Functionality

- **Step-by-Step Guidance**: Three-step conversation flow for condition identification, ICD-10 explanation, and treatment basket details
- **AI-Powered Responses**: Intelligent chatbot powered by gpt-oss-20b model
- **Real-time Data Processing**: Integration with CSV datasets for accurate medical information
- **Interactive Sidebar**: Structured reference panel showing condition details and treatment options

### User Journey

1. **Step 1: Condition Identification** - Users describe their condition
2. **Step 2: ICD-10 Code Explanation** - AI explains the diagnostic code and its importance
3. **Step 3: Treatment Basket** - Detailed breakdown of covered procedures and treatments

## Technology Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Data Processing**: Papa Parse for CSV handling
- **AI Integration**: gpt-oss-20b model
- **Icons**: Lucide React

## Data Sources

The application processes two main CSV datasets:

### HEART AND VASCULATURE CHRONIC CONDITIONS.csv

Contains:

- Condition names (Cardiac Failure, Hypertension, etc.)
- ICD-10 codes (I50.0, I10, etc.)
- Medical descriptions

### Heart and Vasculature Treatment Basket.csv

Contains:

- Diagnostic procedures with codes and coverage limits
- Ongoing management procedures
- Specialist consultation limits

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page
├── components/
│   ├── ChatInterface.tsx   # Main chat interface
│   ├── ChatMessage.tsx     # Individual message component
│   ├── ChatInput.tsx       # Message input component
│   ├── StepIndicator.tsx   # Progress indicator
│   └── Sidebar.tsx         # Reference panel
├── lib/
│   ├── dataProcessor.ts    # CSV data processing
│   └── aiService.ts        # AI response generation
└── types/
    └── index.ts            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd medical-aid-chatbot
```

2. Install dependencies:

```bash
npm install
```

3. Copy your CSV data files to `public/data/`:
   - `HEART AND VASCULATURE CHRONIC CONDITIONS.csv`
   - `Heart and vasculatore treatment basket.csv`

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Start a Conversation**: Type a condition like "I have hypertension" or "heart failure"
2. **Follow the Steps**: The chatbot will guide you through three steps:
   - Condition identification and explanation
   - ICD-10 code details and importance
   - Treatment coverage and procedure breakdown
3. **Use the Sidebar**: Reference panel shows structured information as you progress
4. **Ask Follow-up Questions**: Continue the conversation for more details

## Example Interactions

**User**: "I have heart failure"
**AI**: "I found information about Cardiac Failure. This condition has ICD-10 code I50.0. Congestive heart failure. Let me explain what this means and show you the treatment options covered under your medical aid."

**User**: "What tests are covered?"
**AI**: "Your medical aid covers diagnostic procedures including ECG, Echocardiography, B-Type natriuretic peptide, and more. Check the sidebar for detailed procedure codes and coverage limits."

## AI Integration

The application uses a rule-based AI service that can be extended to integrate with the actual gpt-oss-20b model. The current implementation provides intelligent responses based on:

- Condition matching algorithms
- Medical terminology understanding
- Treatment coverage explanations
- ICD-10 code context

## Customization

### Adding New Conditions

1. Update the CSV files with new condition data
2. The data processor will automatically include new entries
3. No code changes required

### Modifying AI Responses

Edit `src/lib/aiService.ts` to customize response patterns and add new conversation flows.

### Styling Changes

The application uses Tailwind CSS. Modify component classes or extend the Tailwind configuration as needed.

## Future Enhancements

- [ ] Full gpt-oss-20b model integration
- [ ] Voice input/output capabilities
- [ ] Multi-language support
- [ ] Advanced search and filtering
- [ ] Export functionality for treatment summaries
- [ ] Integration with medical aid APIs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or support, please contact the development team or create an issue in the repository.
