import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { DarkpoolarciumUiProgramExplorerLink } from './ui/darkpoolarcium-ui-program-explorer-link'
import { DarkpoolarciumUiCreate } from './ui/darkpoolarcium-ui-create'
import { DarkpoolarciumUiProgram } from '@/features/darkpoolarcium/ui/darkpoolarcium-ui-program'

export default function DarkpoolarciumFeature() {
  const { account } = useSolana()

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="hero py-[64px]">
          <div className="hero-content text-center">
            <WalletDropdown />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AppHero title="Darkpoolarcium" subtitle={'Run the program by clicking the "Run program" button.'}>
        <p className="mb-6">
          <DarkpoolarciumUiProgramExplorerLink />
        </p>
        <DarkpoolarciumUiCreate account={account} />
      </AppHero>
      <DarkpoolarciumUiProgram />
    </div>
  )
}
